import * as signalR from "@microsoft/signalr";
const connection = new signalR.HubConnectionBuilder()

  .withUrl("https://api.dentalbookingonline.com/myhub")

  .withAutomaticReconnect()

  .build();
export default connection;
