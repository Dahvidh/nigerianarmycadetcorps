"use client";
import {useEffect} from "react";
import {useRouter} from "next/navigation";
import {onAuthStateChanged,signOut} from "firebase/auth";
import {doc,getDoc} from "firebase/firestore";
import {auth,db} from "@/config/firebase";
export default function AdminDashboard(){const router=useRouter();useEffect(()=>onAuthStateChanged(auth,async user=>{if(!user){router.replace("/admin/signin");return;}try{const snap=await getDoc(doc(db,"admins",user.uid));if(!snap.exists()||snap.data().active!==true||snap.data().role!=="administrator"){await signOut(auth);router.replace("/admin/signin");return;}router.replace("/admin/personnel");}catch{router.replace("/admin/signin");}}),[router]);return <main className="grid min-h-screen place-items-center bg-slate-100 text-slate-600">Opening restricted personnel workspace…</main>;}