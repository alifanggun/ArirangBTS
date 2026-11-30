import type {Metadata,Viewport} from 'next';import './globals.css';
export const metadata:Metadata={title:'BTS World Tour ARIRANG',description:'BTS WORLD TOUR ARIRANG · Fan-made romanized lyrics and fanchant companion',manifest:'/manifest.json',appleWebApp:{capable:true,statusBarStyle:'black-translucent',title:'BTS Tour'}};
export const viewport:Viewport={themeColor:'#171619',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}`}}/></body></html>}
