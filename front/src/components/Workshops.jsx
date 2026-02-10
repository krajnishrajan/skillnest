import React from 'react';

const workshops = [
  {
    category: 'Design',
    title: 'UI Design Fundamentals',
    instructor: 'Sarah Jenkins',
    instructorImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBBKdB3jRzAyBEjCxOZCQY88EkNUAKnS6JkjqbnGilJx4gt1rKjKDou8XQSkI8LkDtXvwAhOeNO-1fp0rTIq0Hw_GdVRkqGlyTVOPt8hm_Mla-VtbabQ23othgtbpJ40__Ux0_3fS6mtjwbpR1RXQrNM2S9WE5EvLS7SaKMhcQsvlo10gVJQRp4YMoA94R1pu_1P5oeqVYT_LMdotwflo9QGulOehVW_8NdHVmL6fxtyNrsfRsznoYtoTpFvU43tCUXAXuPXRodIE3',
    price: '₹49',
    tag: 'Starts Tomorrow',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACLotY81rrVk7JiKHoX-AdXRzJ5LiqLVSLh8BHC6cubHddZ33E8_ldb22hu29kzgb6N_in6SW9TAPWzhcsGBGUw7OtozikWQNvQdiu-oCprrD3FipLsA_Soxje18a7bHiUpws6qwLtHoxuiRGabUqWYvv-TmqxQ1nQA7BO6tGSVbJOMfNh1jsRjhmstPZAit1zySs7Qmywga1PmN36_YNy_ydzbJzfCYLjn_sx0Tx3DUuf7vqlm51hiR4OrnWHlkgv_mWx7QkMlcSE',
    color: 'bg-primary'
  },
  {
    category: 'Development',
    title: 'Rapid Prototyping in React',
    instructor: 'Marcus T.',
    instructorImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuColgbvftqvW-rfDo2f0gpp-IcutHuZOJFyf_JoPGcr79RV7BG8OJCjC3wc64pbTwiea_id4pu2HuR4mOw_eJv2hYiJkStY2peOVVU6BZZBmLbqVzfQx5kYbvl4zn48v7mQUBVrm7x0vp7-hhM9aHkcRyRI_hnI-I7qRQE96XeZQjdxn0fQmbXS-bUSt-FDq6V0LsY-fSwmqCn7zPbTlMv_KeRxq3MH2V83E7xlOX5zS28AVpq36WKTzVLA8IYLPgDkd_DWk1S4oN40',
    price: '₹75',
    tag: 'Live Workshop',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlIkqkqi9cJ5Fg_zIvgBMXeEUgmzTHWAxozV-GE2Q2ADw36O88tlgdvT_N5JjiiNjEwazTYyPm2Bd-Fglz6G0xl1B-gVy0SpfHj2AIySmqsamN4O-C08MrefDqhuYKd0o7HU967yLjGojLSYI-lLf_fRJ0iiEGjSbFhzqTwbFlWHdVXwdQ-xusixERxhvLiA8-yuA-qoivV-4fXt9taE6lnesyil2hS5rYNxW8iiq8JOVVqt4SThzgz4IgccsBgwLiDwut0bk54Qx0',
    color: 'bg-accent-teal'
  },
  {
    category: 'Business',
    title: 'Digital Marketing 101',
    instructor: 'Elena Gomez',
    instructorImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtoxJ9ROTPoXJCNYpl3JaTu8x2vv4SQIIXeLgsV0PVjm1E_UY6CXBqF43_fwd3YbaKO3Bh5foAsDJJU0oactA4xJjOon-wIAiH4Ec2b7G8cT3H49K1eqIh5xDcIKCoPaOP-ngPABMo1iuZovK49Rswn9dGNRVn8QmmH_7PyDzYbZNOar0n_iy8WMoVxug--LE9WoYv2WX5XZmyOn64Qqsf91wr6rCKewYWxk01Gmx3YN00JoSWgk8cKf7de0aCrBmRnOUe-dt-kumw',
    price: 'Free',
    tag: 'Self-Paced',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNtl7VA1LKdgKLIEtysKZsC_DTO1M-cBwQfito7bKbhKMagT24GHBjXKcZvQCD3FxXGZCkVwbtjz7dGt7vUkXHOqVVVlsFbboZSGKQpucJIb4-KlVAIGjGsPpFipAezNxJI1ULpaXoqGshEVhigRpj1ohrLCvOcwc3Nzk-LhNtchTXp7lxoR88M3oy5GuomcY7LaSgGU6O6AxHvdFLLRZQpbQWuqFVQ3x1nRYMBaCbsQQiAHiP3nnA6N4nFZrybDesUcCuX_4Bij3Q',
    color: 'bg-accent-orange'
  },
  {
    category: 'Productivity',
    title: 'Notion for Students',
    instructor: 'Kai Johnson',
    instructorImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO7Hr07HTLZbcb5Hrder9GrGdE5NX8WfCCOfVmgMpyBpTgZf65ecDPxShTNrbZ9EkIO7n_gs72IRqpPoR3gIlT3RPxV2i046prA-VS-v0Ua1XKz_TCnkD_Eq7JatwrfS2Ci3i0v9aOsjsirwBCkSTp2xCYiUMfqr86tgCXTepiC2UbX9j4xvGUDW5qiGinnVT_JIHguf1gCgliFiG5nvOtso_nCuu0YGBlb-bF7djU-x3xTRZew8t_R8uhMP6_iyOL-cvFKLEJUR7e',
    price: '₹20',
    tag: 'Weekend Intensive',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrdDRZbZ-0N1AtdQEj_-8UaBYd2BQkhKT1GA753HULZJ_cFP3VBOMJGqown8jQaiF43FAyGHBGfSt9HSRW8oOQe0DV9Qeh6X7JRsxBXQhgedMk676B44b4YWtTesJPiXYJcno-0-rShJeu7uXdf_Zc8sEDZCryV0NOS9BSSLc7VKg8nXKxftZglO3i1EWUT4z5s-XwYSojRXz8F_yVwV2kSoRGFro2v3MKLbNP-WM_Sx4NtVdMniklclCm_N0Ki8M-YdCcYP56KDm0',
    color: 'bg-slate-800'
  }
];

const Workshops = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black mb-3">Featured Workshops</h2>
            <p className="text-slate-600">Hand-picked by our curators for career advancement.</p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 snap-x">
          {workshops.map((workshop, index) => (
            <div key={index} className="min-w-[320px] snap-start group cursor-pointer">
              <div className="relative aspect-4/3 rounded-2xl mb-4 overflow-hidden shadow-lg">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                  style={{ backgroundImage: `url('${workshop.image}')` }}
                ></div>
                <div className={`absolute top-4 left-4 ${workshop.color} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider`}>
                  {workshop.category}
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-4 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">{workshop.tag}</p>
                  <h3 className="font-bold text-slate-900">{workshop.title}</h3>
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden">
                    <img alt={workshop.instructor} src={workshop.instructorImg} />
                  </div>
                  <span className="text-sm font-medium text-slate-600">{workshop.instructor}</span>
                </div>
                <span className="text-primary font-bold">{workshop.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workshops;
