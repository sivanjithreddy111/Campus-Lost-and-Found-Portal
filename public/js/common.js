const API = "/api";
function getToken(){return localStorage.getItem("campusToken");}
function getUser(){try{return JSON.parse(localStorage.getItem("campusUser")||"null");}catch{return null;}}
function setAuth(data){localStorage.setItem("campusToken",data.token);localStorage.setItem("campusUser",JSON.stringify(data.user));}
function logout(){localStorage.removeItem("campusToken");localStorage.removeItem("campusUser");location.href="/";}
function authHeaders(){return getToken()?{"Authorization":"Bearer "+getToken()}:{};}
async function api(url,options={}){const headers={...(options.headers||{}),...authHeaders()};if(options.body && typeof options.body!=="string"){headers["Content-Type"]="application/json";options.body=JSON.stringify(options.body);}const res=await fetch(API+url,{...options,headers});let data;try{data=await res.json();}catch{data={};}if(!res.ok)throw new Error(data.message||"Request failed");return data;}
function renderNav(){const node=document.getElementById("navAuth");if(!node)return;const user=getUser();node.innerHTML=user?`<a href="/dashboard.html">Hi, ${escapeHtml(user.name.split(" ")[0])}</a> <a href="#" onclick="logout()">Logout</a>`:`<a href="/login.html">Login</a> <a href="/register.html">Register</a>`;}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function itemCard(item,buttons=""){const badge=item.type==="found"?"found":"lost";const img=item.imageUrl?`<img class="item-image" src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" onerror="this.style.display='none'">`:"";return `<article class="item-card">${img}<span class="pill ${badge}">${badge}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="meta"><span>📍 ${escapeHtml(item.location)}</span><span>📅 ${new Date(item.date).toLocaleDateString()}</span><span>• ${escapeHtml(item.category)}</span></div><div class="card-actions">${buttons}</div></article>`;}
function message(id,text,isError=true){const el=document.getElementById(id);if(el){el.textContent=text;el.style.color=isError?"#b42318":"#087f5b";}}
document.addEventListener("DOMContentLoaded",renderNav);
