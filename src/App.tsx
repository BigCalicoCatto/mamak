import { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const MakanApaHariNi = () => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [currentView, setCurrentView] = useState<string>('makan');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [likeCount, setLikeCount] = useState<number>(0);
  const [recentlyShown, setRecentlyShown] = useState<string[]>([]);

  const foodData: Record<string, string[]> = {
    tomyam: ["Tom Yam Campur", "Nasi Goreng Paprik", "Kuey Teow Goreng", "Mee Goreng Basah", "Ayam Masak Merah", "Sup Tulang", "Nasi Goreng Tom Yam", "Daging Black Pepper", "Ikan Tiga Rasa", "Sotong Celup Tepung"],
    mamak: ["Roti Canai", "Roti Tissue", "Nasi Kandar + Ayam Goreng", "Maggi Goreng", "Murtabak Daging", "Tosai", "Roti Bom", "Nasi Lemak Ayam Goreng", "Mee Goreng Mamak", "Teh Tarik + Roti Bakar", "Nasi Kandar + Kari Ayam", "Indomie Goreng Telur"],
    random: ["Nasi Ayam Penyet", "Nasi Lemak Rendang", "Nasi Kerabu", "Laksa Johor", "Nasi Briyani", "Chicken Chop", "Fish and Chips", "Spaghetti Carbonara", "Nasi Arab Mandy", "Burger Ramly Special", "Ayam Geprek", "Nasi Kukus Ayam Berempah"]
  };

  const drinkData: string[] = ["Teh Tarik", "Teh O Ais Limau", "Kopi O", "Milo Ais", "Sirap Bandung", "Air Limau Ais", "Teh C Peng", "Nescafe Ais", "Milo Tabur", "Horlicks Ais", "Cham", "Kopi Jantan", "Teh Halia", "Ribena Ais"];
  const placeData: string[] = ["Kedai Mamak", "Kedai Tomyam", "KFC", "McDonald's", "Pelita Nasi Kandar", "OldTown White Coffee", "Secret Recipe", "The Chicken Rice Shop", "Nando's", "Sushi King", "Pizza Hut", "myBurgerLab", "Boat Noodle", "Texas Chicken", "Marrybrown"];

  const getRandomFakeNumber = (): number => [234, 411, 456, 512, 578, 649, 666, 678, 723, 801][Math.floor(Math.random() * 10)];
  const getAllFood = (): string[] => [...foodData.tomyam, ...foodData.mamak, ...foodData.random];
  const getWeightedRandom = (items: string[]): string => {
    const availableItems = items.filter(item => !recentlyShown.includes(item));
    const itemsToUse = availableItems.length > 0 ? availableItems : items;
    return itemsToUse[Math.floor(Math.random() * itemsToUse.length)];
  };

  const randomize = () => {
    setIsAnimating(true);
    let result: string;
    if (currentView === 'makan') result = getWeightedRandom(selectedCategory === 'semua' ? getAllFood() : foodData[selectedCategory]);
    else if (currentView === 'minum') result = getWeightedRandom(drinkData);
    else result = getWeightedRandom(placeData);
    setTimeout(() => { setSelectedItem(result); setLikeCount(getRandomFakeNumber()); setRecentlyShown(prev => [result, ...prev].slice(0, 15)); setIsAnimating(false); }, 300);
  };

  const categories = [{ id: 'semua', name: 'Semua' }, { id: 'mamak', name: 'Kedai Mamak' }, { id: 'tomyam', name: 'Kedai Tomyam' }, { id: 'random', name: 'Menu Lain' }];

  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg, #fff5eb 0%, #ffffff 50%, #fffbf0 100%)',fontFamily:'system-ui,-apple-system,sans-serif'}}>
      <SpeedInsights />
      
      <button onClick={()=>setMenuOpen(!menuOpen)} style={{position:'fixed',top:24,right:24,zIndex:50,width:56,height:56,background:'#fff',borderRadius:'50%',boxShadow:'0 10px 25px rgba(0,0,0,0.1)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',transition:'all 0.3s'}}>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          <span style={{display:'block',width:24,height:2,background:'#1f2937',transition:'all 0.3s',transform:menuOpen?'rotate(45deg) translateY(8px)':'none'}}/>
          <span style={{display:'block',width:24,height:2,background:'#1f2937',transition:'all 0.3s',opacity:menuOpen?0:1}}/>
          <span style={{display:'block',width:24,height:2,background:'#1f2937',transition:'all 0.3s',transform:menuOpen?'rotate(-45deg) translateY(-8px)':'none'}}/>
        </div>
      </button>

      <div style={{position:'fixed',top:0,right:0,height:'100%',width:320,background:'#fff',boxShadow:'-5px 0 25px rgba(0,0,0,0.1)',transform:menuOpen?'translateX(0)':'translateX(100%)',transition:'transform 0.3s',zIndex:40,overflowY:'auto'}}>
        <div style={{padding:32}}>
          <h3 style={{fontSize:24,fontWeight:'bold',marginBottom:32,color:'#1f2937'}}>Menu</h3>
          <div style={{display:'flex',flexDirection:'column',gap:12,marginBottom:32}}>
            {[
              {view:'makan',emoji:'🍽️',text:'Makan Apa Hari Ni?',grad:'linear-gradient(to right,#f97316,#dc2626)'},
              {view:'minum',emoji:'🥤',text:'Minum Apa Hari Ni?',grad:'linear-gradient(to right,#3b82f6,#06b6d4)'},
              {view:'makanmana',emoji:'📍',text:'Makan Mana Hari Ni?',grad:'linear-gradient(to right,#10b981,#059669)'}
            ].map(btn=>(
              <button key={btn.view} onClick={()=>{setCurrentView(btn.view);setSelectedItem(null);setSelectedCategory('semua');setMenuOpen(false);}} style={{width:'100%',textAlign:'left',padding:20,borderRadius:16,fontWeight:600,border:'none',cursor:'pointer',background:currentView===btn.view?btn.grad:'#f9fafb',color:currentView===btn.view?'#fff':'#374151',boxShadow:currentView===btn.view?'0 10px 25px rgba(249,115,22,0.3)':'none',transform:currentView===btn.view?'scale(1.05)':'scale(1)',transition:'all 0.3s'}}>
                <span style={{fontSize:24,marginRight:12}}>{btn.emoji}</span>{btn.text}
              </button>
            ))}
          </div>
          {currentView==='makan'&&(<><div style={{fontSize:11,textTransform:'uppercase',color:'#9ca3af',marginBottom:12,fontWeight:600}}>Kategori</div><div style={{display:'flex',flexDirection:'column',gap:8}}>{categories.map(cat=><button key={cat.id} onClick={()=>{setSelectedCategory(cat.id);setMenuOpen(false);}} style={{width:'100%',textAlign:'left',padding:12,borderRadius:12,border:'none',cursor:'pointer',background:selectedCategory===cat.id?'#fed7aa':'#f9fafb',color:selectedCategory===cat.id?'#c2410c':'#6b7280',fontWeight:selectedCategory===cat.id?600:400,transition:'all 0.2s'}}>{cat.name}</button>)}</div></>)}
        </div>
      </div>

      {menuOpen&&<div onClick={()=>setMenuOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',zIndex:30}}/>}

      <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
        <div style={{width:'100%',maxWidth:512}}>
          <h1 style={{fontSize:56,fontWeight:900,textAlign:'center',marginBottom:48,background:'linear-gradient(to right,#ea580c,#dc2626)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
            {currentView==='makan'?'Makan Apa Hari Ni?':currentView==='minum'?'Minum Apa Hari Ni?':'Makan Mana Hari Ni?'}
          </h1>

          {selectedItem?(
            <div style={{transition:'all 0.3s',transform:isAnimating?'scale(0.9)':'scale(1)',opacity:isAnimating?0:1}}>
              <div style={{background:'#fff',borderRadius:24,boxShadow:'0 25px 50px rgba(0,0,0,0.1)',padding:40,marginBottom:32,border:'1px solid #f3f4f6'}}>
                <div style={{fontSize:80,textAlign:'center',marginBottom:24}}>{currentView==='makan'?'🍽️':currentView==='minum'?'🥤':'📍'}</div>
                <h2 style={{fontSize:30,fontWeight:'bold',textAlign:'center',color:'#111827',marginBottom:16}}>{selectedItem}</h2>
                <div style={{textAlign:'center',fontSize:14,color:'#6b7280',background:'#f9fafb',borderRadius:9999,padding:'8px 16px'}}><span style={{fontWeight:600,color:'#ea580c'}}>{likeCount} orang</span> suka ni hari ini! 👍</div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                <button onClick={()=>setLikeCount(p=>p+1)} style={{width:'100%',background:'linear-gradient(to right,#10b981,#059669)',color:'#fff',fontWeight:'bold',padding:'20px 32px',borderRadius:16,boxShadow:'0 10px 25px rgba(16,185,129,0.3)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:12,fontSize:18,transition:'all 0.3s'}}><span style={{fontSize:24}}>👍</span>SUKA!</button>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                  <button onClick={randomize} style={{background:'linear-gradient(to right,#ef4444,#ec4899)',color:'#fff',fontWeight:'bold',padding:20,borderRadius:16,boxShadow:'0 10px 25px rgba(239,68,68,0.3)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}><span style={{fontSize:20}}>👎</span>Tak Nak</button>
                  <button onClick={randomize} disabled={isAnimating} style={{background:'linear-gradient(to right,#f97316,#eab308)',color:'#fff',fontWeight:'bold',padding:20,borderRadius:16,boxShadow:'0 10px 25px rgba(249,115,22,0.3)',border:'none',cursor:isAnimating?'not-allowed':'pointer',opacity:isAnimating?0.5:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8}}><span style={{fontSize:20}}>🔄</span>Cuba Lagi</button>
                </div>
              </div>
            </div>
          ):(
            <div style={{textAlign:'center'}}>
              <button onClick={randomize} disabled={isAnimating} style={{background:'linear-gradient(to right,#f97316,#dc2626,#ec4899)',color:'#fff',fontWeight:900,padding:'32px 48px',borderRadius:24,fontSize:28,boxShadow:'0 25px 50px rgba(249,115,22,0.4)',border:'none',cursor:isAnimating?'not-allowed':'pointer',display:'inline-flex',alignItems:'center',gap:16,opacity:isAnimating?0.5:1}}><span style={{fontSize:48}}>🎲</span>RANDOMIZE!</button>
              <p style={{color:'#9ca3af',marginTop:24,fontSize:14}}>Tekan untuk suggestion! ✨</p>
            </div>
          )}
        </div>
      </div>

      <footer style={{position:'fixed',bottom:0,width:'100%',background:'rgba(255,255,255,0.8)',backdropFilter:'blur(12px)',borderTop:'1px solid #f3f4f6',padding:12}}>
        <div style={{textAlign:'center',fontSize:12,color:'#9ca3af'}}>
          <a href="#about" style={{color:'#9ca3af',textDecoration:'none'}}>About</a><span style={{margin:'0 12px'}}>•</span>
          <a href="#privacy" style={{color:'#9ca3af',textDecoration:'none'}}>Privacy</a><span style={{margin:'0 12px'}}>•</span>
          <a href="#contact" style={{color:'#9ca3af',textDecoration:'none'}}>Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default MakanApaHariNi;
