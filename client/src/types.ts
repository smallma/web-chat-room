export interface LoginInfo {
  nickname: string;
  uuid: string;
  selectAvatarId: number;
}

export interface ReceiveMessage extends LoginInfo {
  type: number;
  msgid: number;
  date: string;
  msg: string;
  users: Array<{ nickname: string }>;
}

export interface SendMessage extends Partial<LoginInfo> {
  type: number;
  msg?: string;
}
