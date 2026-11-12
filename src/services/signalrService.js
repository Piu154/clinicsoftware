import * as signalR from "@microsoft/signalr";


const getToken = () => localStorage.getItem("token") || "";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://api.dentalbookingonline.com/myhub", {
    accessTokenFactory: getToken,
  })
  .withAutomaticReconnect([0, 2000, 5000, 10000, 30000])
  .configureLogging(signalR.LogLevel.Information)
  .build();

export default connection;