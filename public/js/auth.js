document.addEventListener("DOMContentLoaded",()=>{
 const login=document.getElementById("loginForm"),register=document.getElementById("registerForm");
 if(login)login.addEventListener("submit",async e=>{e.preventDefault();const fd=new FormData(login);try{const data=await api("/auth/login",{method:"POST",body:Object.fromEntries(fd)});setAuth(data);location.href="/dashboard.html";}catch(err){message("message",err.message);}});
 if(register)register.addEventListener("submit",async e=>{e.preventDefault();const fd=new FormData(register);try{const data=await api("/auth/register",{method:"POST",body:Object.fromEntries(fd)});setAuth(data);location.href="/dashboard.html";}catch(err){message("message",err.message);}});
});