import {useEffect, useState} from 'react';
const empty={roomId:'1',owner:'Nam',title:'',date:new Date().toLocaleDateString('sv-SE'),startTime:'09:00',endTime:'10:00',repeatWeeks:'1'};
export default function BookingForm({initialRoomId}){
 const [rooms,setRooms]=useState([]); const [form,setForm]=useState({...empty,roomId:initialRoomId?String(initialRoomId):empty.roomId}); const [message,setMessage]=useState(''); const [conflict,setConflict]=useState(null);
 useEffect(()=>{fetch('/api/rooms').then(r=>r.json()).then(setRooms)},[]);
 const field=name=>({value:form[name],onChange:e=>{setMessage("");setConflict(null);setForm({...form,[name]:e.target.value})}});
 const submit=async e=>{e.preventDefault(); setMessage(""); const r=await fetch('/api/bookings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)}); const x=await r.json(); if(r.status===409&&x.canBookAvailable){setConflict(x);return} setConflict(null); setMessage(r.ok?`Đã đặt ${x.createdCount} buổi`:x.error)};
 const bookAvailable=async()=>{const r=await fetch('/api/bookings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...form,clashAction:'available'})});const x=await r.json();setConflict(null);setMessage(r.ok?`Đã đặt ${x.createdCount} buổi, bỏ qua ${x.skippedDates?.length||0} tuần trùng`:x.error)};
 return <form onSubmit={submit}>
  <label>Phòng <select {...field('roomId')}>{rooms.map(room=><option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
  <label>Nội dung <input {...field('title')}/></label><label>Ngày <input type="date" {...field('date')}/></label><label>Từ <input type="time" {...field('startTime')}/></label><label>Đến <input type="time" {...field('endTime')}/></label>
  <label>Lặp hằng tuần, số tuần (1 là không lặp) <input type="number" min="1" max="12" {...field('repeatWeeks')}/></label><button>Đặt phòng</button>{conflict&&<div><p>{conflict.error}</p><button type="button" onClick={bookAvailable}>Đặt các tuần còn trống</button> <button type="button" className="btn-secondary" onClick={()=>setConflict(null)}>Thôi</button></div>}<p>{message}</p>
 </form>;
}
