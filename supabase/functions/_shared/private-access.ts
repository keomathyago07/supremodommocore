export function isPrivateAccount(email:unknown,allowed:unknown){
  const configured=typeof allowed==='string'?allowed.trim().toLowerCase():'';
  return !!configured&&typeof email==='string'&&email.trim().toLowerCase()===configured;
}
