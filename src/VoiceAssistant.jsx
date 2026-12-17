import React, { useEffect, useRef, useState } from "react";
import axiosInstance from "./helper/axiosInstance/axiosInstance";
import { defaultLogOut, getUser } from "./services";

const ASK_URL = "/api/Assistant/ask";

// Put your frontend routes here. A report link is hidden while its route is empty.
const REPORT_ROUTES = {
  AppointmentConfirmation: "",
  BusinessInsights: "",
  ClinicComparison: "",
};

const DEMO_QUESTIONS = [
  "Show me my clinics",
  "Get me Meadowbrook details",
  "Who is not confirmed tomorrow at Meadowbrook?",
  "What was Meadowbrook's production last month?",
  "Which clinic had the highest production last month?",
];

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const readToken = () =>
  (localStorage.getItem("_t") || "").replace(/^"|"$/g, "");

const isSignedIn = () => {
  try {
    return Boolean(readToken()) && getUser()?.exp > Date.now() / 1000;
  } catch {
    return false;
  }
};

const speak = (text) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  if (text) window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
};

const openReport = (route, query) => {
  window.history.pushState({}, "", `${route}?${query}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
};

function DataTable({ columns, rows }) {
  return (
    <div className="va-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const { group, ...cells } = row;
            const divider = group === "Bottom" && rows[i - 1]?.group === "Top";
            return (
              <tr
                key={i}
                className={`${divider ? "va-divider" : ""} va-${group}`}
              >
                {Object.values(cells).map((v, j) => (
                  <td key={j}>
                    {typeof v === "boolean" ? (v ? "Yes" : "") : v}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Answer({ data, isLast, onAsk }) {
  const { card, table, clinics, report, options, suggestions } = data;
  const route = report && REPORT_ROUTES[report.key];
  const compare = card?.rows?.some((r) => r.previous !== undefined);
  const chips = data.needsClarification ? options : suggestions;

  return (
    <div className="va-answer">
      <p className="va-speech">{data.speech}</p>

      {data.needsClarification && isLast && (
        <div className="va-chips">
          {chips?.map((o) => (
            <button key={o} onClick={() => onAsk(o)}>
              {o}
            </button>
          ))}
        </div>
      )}

      {card && (
        <div className="va-scroll">
          <table>
            <caption>{card.title}</caption>
            {compare && (
              <thead>
                <tr>
                  <th>Value</th>
                  <th>Now</th>
                  <th>Before</th>
                  <th>Change</th>
                </tr>
              </thead>
            )}
            <tbody>
              {card.rows?.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.value}</td>
                  {compare && <td>{r.previous}</td>}
                  {compare && (
                    <td className={`va-${r.assessment}`}>{r.change}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {route && (
        <button
          className="va-link"
          onClick={() => openReport(route, report.query)}
        >
          Open full report
        </button>
      )}

      {table?.rows?.length > 0 && <DataTable {...table} />}

      {clinics?.length > 0 && (
        <DataTable
          columns={["Clinic", "City", "State", "Phone", "Status"]}
          rows={clinics.map((c) => ({
            name: c.clinicName,
            city: c.city,
            state: c.state,
            phone: c.phoneNumber,
            status: c.active ? "Active" : "Inactive",
          }))}
        />
      )}

      {!data.needsClarification && isLast && chips?.length > 0 && (
        <div className="va-chips">
          {chips.map((s) => (
            <button key={s} onClick={() => onAsk(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Mounted only while open, so closing clears the chat and context
function Panel({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const context = useRef(null);
  const recognition = useRef(null);
  const request = useRef(null);
  const bodyRef = useRef(null);

  useEffect(
    () => () => {
      recognition.current?.abort();
      request.current?.abort();
      window.speechSynthesis?.cancel();
    },
    [],
  );

  useEffect(() => {
    // Keep the latest question at the top so its answer reads from the start
    const questions = bodyRef.current.querySelectorAll(".va-question");
    questions[questions.length - 1]?.scrollIntoView({ block: "start" });
  }, [messages]);

  const add = (message) => setMessages((list) => [...list, message]);

  const ask = async (value) => {
    const question = value.trim();
    if (!question || busy) return;
    recognition.current?.abort();
    speak("");
    setText("");
    setBusy(true);
    add({ question });

    const controller = new AbortController();
    request.current = controller;

    try {
      const res = await axiosInstance.post(
        ASK_URL,
        { text: question, context: context.current },
        {
          headers: { Authorization: `Bearer ${readToken()}` },
          signal: controller.signal,
          timeout: 300000,
        },
      );
      const body = res.data ?? res;
      const data = body.data || body;
      context.current = data.context || null;
      add({ data });
      speak(data.speech);
    } catch (error) {
      if (error.response?.status === 401) return defaultLogOut();
      add({ data: { speech: "I couldn't get an answer. Please try again." } });
    } finally {
      setBusy(false);
    }
  };

  const toggleMic = () => {
    if (listening) return recognition.current?.stop();
    speak("");
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.onresult = (e) => ask(e.results[0][0].transcript);
    rec.onerror = (e) => {
      if (e.error === "not-allowed") {
        add({
          data: {
            speech:
              "Allow microphone access in your browser, or type your question.",
          },
        });
      }
    };
    rec.onend = () => setListening(false);
    recognition.current = rec;
    rec.start();
    setListening(true);
  };

  return (
    <div
      className="va-panel"
      role="dialog"
      aria-label="Voice assistant"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <header>
        <strong>Dental Assistant</strong>
        <button onClick={onClose} aria-label="Close assistant">
          ✕
        </button>
      </header>

      <div className="va-body" ref={bodyRef} aria-live="polite">
        {messages.length === 0 && (
          <Answer
            data={{
              speech: "Ask about your clinics.",
              suggestions: DEMO_QUESTIONS,
            }}
            isLast
            onAsk={ask}
          />
        )}
        {messages.map((m, i) =>
          m.question ? (
            <p key={i} className="va-question">
              {m.question}
            </p>
          ) : (
            <Answer
              key={i}
              data={m.data}
              isLast={i === messages.length - 1}
              onAsk={ask}
            />
          ),
        )}
        {busy && <p className="va-thinking">Thinking…</p>}
      </div>

      <footer>
        {SpeechRecognition && (
          <button
            className={`va-mic ${listening ? "is-on" : ""}`}
            onClick={toggleMic}
            disabled={busy}
            aria-label={listening ? "Stop listening" : "Speak your question"}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
        )}
        <input
          autoFocus
          value={text}
          maxLength={300}
          placeholder={listening ? "Listening…" : "Type your question"}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask(text)}
        />
        <button
          className="va-send"
          onClick={() => ask(text)}
          disabled={busy || !text.trim()}
        >
          Send
        </button>
      </footer>
    </div>
  );
}

export default function VoiceAssistant() {
  const [signedIn, setSignedIn] = useState(isSignedIn);
  const [open, setOpen] = useState(false);

  // Login and logout don't re-render App, so check the token periodically
  useEffect(() => {
    const id = setInterval(() => {
      const next = isSignedIn();
      setSignedIn(next);
      if (!next) setOpen(false);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (!signedIn) return null;

  return (
    <>
      {open && <Panel onClose={() => setOpen(false)} />}
      <button
        className="va-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open assistant"}
      >
        <svg
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M4 5h16v11H9l-5 4z" />
          <path d="M8 10.5h8" />
        </svg>
      </button>
    </>
  );
}
