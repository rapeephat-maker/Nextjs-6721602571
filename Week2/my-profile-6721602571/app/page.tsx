import Image from "next/image";

export default function Home() {
  return (
    <>
    <div>
     <header className="header">
      <div className="header-title">MY PROFILE<span></span></div>
     </header>
     <main className="main">
      <div className="profile-image">
        <Image 
        src="/profile.jpg" 
        alt="Profile"
         width={200} height={300}
         priority />
        
      </div>
      <div className="profile-info">
        <h2>ประวัติส่วนตัว </h2><br />
         ชื่อ: นายรภีพัส เพชรทอง <br />
         รหัสนักศึกษา: 6721602571 <br />
         สาขา: เทคโนโลยีสารสนเทศ <br />
        ความสนใจ: สนใจในการพัฒนาเว็บไซต์และแอปพลิเคชันมือถือ <br />
      <div className="Skill" id="Skillt">
          <span>MY SKILLS</span>
            <div className="tags">
              <p>HTML CSS JAVASCRIPT</p>
              <p>FLUTTER</p>
              <p>FIGMA</p>
            </div>
          </div>  
      </div>
     </main>
     <footer className="footer">
       <p>© 2027 MY PROFILE RAPEEPHAT 6721602571 </p>
     </footer>
     </div>
     </>

  );
}
