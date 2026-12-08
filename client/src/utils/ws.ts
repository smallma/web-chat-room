import type { ReceiveMessage } from '../types';

interface receiveMsg {
  data: string;
  [propName: string]: any;
}

const wsURL:string = import.meta.env.VUE_APP_WS_URL || 'ws://localhost:8001';
let ws:WebSocket;

function websocketsend(msg:string):void {
  ws.send(msg);
}

function websockemessage(receiveMsg:receiveMsg, cb:(msg:ReceiveMessage) => void):void {
  const msg:ReceiveMessage = JSON.parse(receiveMsg.data);
  if (typeof cb === 'function') {
    cb(msg);
  }
}

function initWebsocket(cb:(msg:ReceiveMessage)=>void):void {
  ws = new WebSocket(wsURL);

  ws.onopen = (event: Event): void => {
    console.log('ws connecting: ', event);
  };

  ws.onerror = (): void => {
    console.error('ws connect failed, error');
  };

  ws.onmessage = (receiveMsg: receiveMsg): void => {
    websockemessage(receiveMsg, cb);
  };

  ws.onclose = (): void => {
    console.log('ws close connection');
  };
}
export default {
  initWebsocket,
  websockemessage,
  websocketsend,
};
