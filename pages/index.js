export default function Home(){
  return (
    <main>
      <section className="hero">
        <div className="bg bg1"></div>
        <div className="center">
          <h1 className="names"><i>Tuğçe <span>&</span> Tayfur</i></h1>
          <p className="lead"><i>Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.</i></p>
          <p className="hint">Detaylar için aşağı kaydırınız.</p>
        </div>
      </section>

      <section className="info">
        <div className="card">
          <h2>Düğün Bilgileri</h2>
          <p><strong>Adres:</strong> Ezo Davet<br/>33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
          <p><strong>Tarih:</strong> 4 Ekim 2025 Cumartesi</p>
          <p><strong>Saat:</strong> 19:00 &nbsp;|&nbsp; <strong>Nikah:</strong> 19:15</p>
          <a className="btn green" href="https://maps.google.com/?q=Ezo+Davet+Avcılar" target="_blank" rel="noreferrer">Yol Tarifi</a>
          <div id="countdown" className="countdown">Yükleniyor...</div>
        </div>
      </section>

      <section className="rsvp">
        <div className="bg bg2"></div>
        <div className="formwrap">
          <h2>Katılım Bildirimi</h2>
          <form action="https://formsubmit.co/tt16052025@gmail.com" method="POST" className="rsvpform">
            <input type="hidden" name="_next" value="/tesekkurler" />
            <input type="hidden" name="_captcha" value="false" />
            <input name="Ad Soyad" placeholder="Adınız Soyadınız" required />
            <input name="Katılımcı Sayısı" type="number" min="1" placeholder="Katılımcı Sayısı" required />
            <button className="btn green" type="submit">Gönder</button>
          </form>
        </div>
      </section>
      <script dangerouslySetInnerHTML={{__html:`
        (function(){
          function pad(n){return n<10? '0'+n : n}
          function update(){
            const end = new Date('2025-10-04T19:00:00');
            const now = new Date();
            let diff = end - now;
            if(diff<0){document.getElementById('countdown').innerText='Bugün!'; return}
            const d = Math.floor(diff/86400000);
            diff%=86400000;
            const h = Math.floor(diff/3600000);
            diff%=3600000;
            const m = Math.floor(diff/60000);
            const s = Math.floor(diff/1000)%60;
            document.getElementById('countdown').innerText = d+' gün '+h+' saat '+m+' dakika '+s+' saniye';
          }
          update(); setInterval(update,1000);
        })();
      `}} />
    </main>
  )
}