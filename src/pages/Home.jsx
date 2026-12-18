// import PageHeader from '../components/PageHeader';

const gallery = [
  { title: 'Child', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/130546804_196681392093611_938250394239326382_n.jpg?stp=dst-jpg_tt6&cstp=mx893x1280&ctp=s893x1280&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Hy9h4e5HpKIQ7kNvwG0lZXW&_nc_oc=AdoV8HAK0A5MmqG_S9Bf218-92fNA1Cvg4bSivBlAhKH_r3X669ye_24G1cuANPkvSg&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=BcwiEloxM2otTMaPPlJDGQ&_nc_ss=7b3a8&oh=00_AQVwC5yKczwJehgkDhETynBhqTJMJoK9uTjVSE6UUqEubg&oe=6B4B4F08' },
  { title: 'Kabir Singh', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/116709828_144921123936305_5031611541349381170_n.jpg?stp=dst-jpg_tt6&cstp=mx1184x1672&ctp=s1184x1672&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=qWSe4aqjZZIQ7kNvwG_0m8f&_nc_oc=AdqWtHGSfuhrhCEdpGhWQE07ti8wPhke2PGTDShP_NJ7Fkw0JygVm8dlwk05fkeqkqw&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=jvUNXTHA6QFtpQzqww1jxQ&_nc_ss=7b3a8&oh=00_AQVOoYNTjTM-qy-vqzRjKrRLfaEXaM-x-TTPDS_2q2gzRw&oe=6B4B4D28' },
  { title: 'Dangal', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/107909489_134426904985727_1721816512742338749_n.jpg?stp=dst-jpg_tt6&cstp=mx1286x847&ctp=s1286x847&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=_5Ws7Ld5gZwQ7kNvwG07YWh&_nc_oc=AdqYZ3eCKod9Fz2wTbXnC7-oHnuYCc4V6wDPIKydRMZdAk-Al7cowuFcMySf8IJA9bk&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=9eJ7OeYJxLIT5Gz0wxxcTw&_nc_ss=7b3a8&oh=00_AQXG7yd7W_7WZ4UmVAJfdvehaHzrDgZ6XC-pouIWrx6mFA&oe=6B4B4385' },
  { title: 'PUB-G', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/107055201_130975281997556_6598961472140956247_n.jpg?stp=dst-jpg_tt6&cstp=mx1510x1036&ctp=s1510x1036&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=0jcHQnA4eWIQ7kNvwH7kfiS&_nc_oc=Adq4fE9bnBrRExMhO74kloLK5DhEclUV4JjNetLMlQMYj4m5Hb2kiZfTWP93T_TXL6c&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=2G_CqKpc2ddShomYyMKVuw&_nc_ss=7b3a8&oh=00_AQVrXOYpefqu_6rpF8UPsHSW5aFe7-I19H5poVdNKT4W3A&oe=6B4B4F5B' },
  { title: 'Work Collage', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/106732916_129035675524850_7892660727605928913_n.jpg?stp=dst-jpg_tt6&cstp=mx960x960&ctp=s960x960&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=ubkWaV9JND0Q7kNvwGhVT9o&_nc_oc=AdosdhmwKOVdLp5DlO1ZX_eU4aG1uitjEYpBvlUX7hieYwBUvKo9Efh32kqqF6Eokgw&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=YiAnZeEwN7Q3pxODkx0Chw&_nc_ss=7b3a8&oh=00_AQWSUcaL7YNf5Oyia22X1C3QCHfK47agubFUeplPRL-VnQ&oe=6B4B3A3B' },
  { title: 'Ocean view', image: 'https://scontent.fpnq8-1.fna.fbcdn.net/v/t1.6435-9/157580813_254838169611266_1627495112419100712_n.jpg?stp=dst-jpg_tt6&cstp=mx1640x924&ctp=s1640x924&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=TvQHmCBZ0R0Q7kNvwHDpx16&_nc_oc=AdqYzmUTQqIvCwOfFaQBBf-43XsR4uEnkTYlhyykpqHK2nkRBgAGvp5h0jIK8wwCtro&_nc_zt=23&_nc_ht=scontent.fpnq8-1.fna&_nc_gid=ahbk3v8_aRK04RPQI8h_FA&_nc_ss=7b3a8&oh=00_AQV7Mz6ZHQd8JMXO24goYsse5RSFNkORA77XIH41Qm26Mw&oe=6B4B54F4' },
];

export default function Home() {
  return (
    <main className="container py-5">
      <section className="hero-banner mb-5">
          <a href="#gallery" className="btn btn-light rounded-pill fw-semibold explore-btn">Explore gallery</a>
      </section>

      <section id="gallery">
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
          <div><div className="eyebrow">VISUAL INSPIRATION</div><h2 className="section-title mb-0">Explore the gallery</h2></div>
          <span className="text-secondary small">A little inspiration for your day</span>
        </div>
        <div className="row g-4">
          {gallery.map((item) => (
            <div className="col-sm-6 col-lg-4" key={item.title}>
              <article className="gallery-card">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-caption">{item.title}</div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
