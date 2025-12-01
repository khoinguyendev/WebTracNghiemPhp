import { request } from "./api";

export async function login(form:AuthLogin) {
  return request<ResponseLogin>("api/auth/login", {
    method: "POST",
    data: form,

  });
}

export async function getMe() {
  return request<{email:string,role:string,userId:number}>("api/auth/me", { method: "GET",withAuth:true });
}


export type AuthLogin={
    email:string,
    password:string,
}

export type ResponseLogin={
  user:{
    email:string;
    sub:number;
    role:string;
  },
  access_token:string
}