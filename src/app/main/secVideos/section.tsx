'use client';
import { useEffect, useRef, useState } from 'react';
import SectionHead from '../components/sectionHead';

// 5. 변호사 영상: 왼쪽 휴대폰 + 오른쪽 질문 8개. 질문을 누르면 휴대폰에서 그 답 영상이 소리와 함께 재생
// 화면 밖으로 나가면 멈춤 · 다 보면 처음 화면으로. v = /assets/videos/lawyer-{v}.mp4
const QS = [
    { v: 4, len: '0:26', tag: '변호사 비용', q: '회생 맡길 돈이 없어도 시작할 수 있나요?' },
    { v: 6, len: '0:22', tag: '도박·코인 빚', q: '도박이나 코인으로 생긴 빚도 회생이 되나요?' },
    { v: 1, len: '0:30', tag: '자영업자', q: '장사하다 생긴 빚, 어디서부터 정리하나요?' },
    { v: 7, len: '0:39', tag: '신청 전 주의', q: '신청 전에 하면 안 되는 일이 있나요?' },
    { v: 3, len: '0:42', tag: '진행 중 주의', q: '회생 중에 불리해지는 행동은 무엇인가요?' },
    { v: 2, len: '0:25', tag: '독촉·돌려막기', q: '돌려막기, 연락 끊기… 이렇게 버텨도 될까요?' },
    { v: 5, len: '0:27', tag: '신용 걱정', q: '빚을 숨기고 버티다 커지면 어떻게 하나요?' },
    { v: 8, len: '0:50', tag: '이자만 내는 중', q: '이자만 꼬박꼬박 내며 버티는 게 최선일까요?' },
];
const src = (v: number) => `/assets/videos/lawyer-${v}.mp4`;
const poster = (v: number) => `/assets/videos/lawyer-${v}.webp`;

const SectionVideos = () => {
    const phoneRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [cur, setCur] = useState(0);
    const [on, setOn] = useState(false); // 재생 화면(컨트롤 보임)
    const [playing, setPlaying] = useState(false);

    const q = QS[cur];
    const nextI = (cur + 1) % QS.length;
    const nq = QS[nextI];

    // 누른 순간에 재생해야 소리가 막히지 않아서, 영상 주소도 여기서 바로 바꿈
    const play = (i: number) => {
        const v = videoRef.current;
        if (!v) return;
        if (i !== cur) {
            v.pause();
            v.poster = poster(QS[i].v);
            v.src = src(QS[i].v);
            setCur(i);
        }
        setOn(true);
        v.controls = true;
        v.play().catch(() => {
            setOn(false);
            v.controls = false;
        });
    };

    // 휴대폰이 머리말이나 아래 상담 띠에 가려 있으면 보이는 만큼만 살짝 움직임
    const nudge = () => {
        const ph = phoneRef.current;
        if (!ph) return;
        const r = ph.getBoundingClientRect();
        const hd = document.querySelector('.header');
        const bar = document.querySelector('.dl-bar');
        const top = (hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0) + 8;
        const bot =
            (bar && !bar.classList.contains('is-hidden')
                ? Math.min(innerHeight, bar.getBoundingClientRect().top)
                : innerHeight) - 8;
        let dy = r.bottom > bot ? r.bottom - bot : 0;
        if (r.top - dy < top) dy = r.top - top;
        const smooth = document.documentElement.classList.contains('motion');
        if (Math.abs(dy) > 2) scrollBy({ top: dy, behavior: smooth ? 'smooth' : 'auto' });
    };

    useEffect(() => {
        const v = videoRef.current;
        const ph = phoneRef.current;
        if (!v || !ph) return;
        const onPlay = () => setPlaying(true);
        const onPause = () => setPlaying(false);
        const onEnded = () => {
            v.controls = false;
            setOn(false);
            v.currentTime = 0;
            v.load();
        };
        v.addEventListener('play', onPlay);
        v.addEventListener('pause', onPause);
        v.addEventListener('ended', onEnded);
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) v.pause();
            },
            { threshold: 0.25 }
        );
        io.observe(ph);
        return () => {
            v.removeEventListener('play', onPlay);
            v.removeEventListener('pause', onPause);
            v.removeEventListener('ended', onEnded);
            io.disconnect();
        };
    }, []);

    return (
        <section className="section videos" id="videos">
            <div className="container">
                <SectionHead
                    num="05"
                    label="변호사 영상"
                    title={
                        <>
                            혼자 고민하던 그 질문,
                            <br />
                            <span className="grad-text">대표변호사가 직접</span> 답해요
                        </>
                    }
                    desc={
                        <>
                            상담에서 가장 많이 받는 질문 8가지를 골랐어요.
                            <br />
                            지금 내 상황과 비슷한 질문부터 눌러 보세요.
                        </>
                    }
                />
                <div className={`vd${playing ? ' is-playing' : ''}`}>
                    <div className="vd-stage reveal">
                        <div className={`vd-phone${on ? ' is-on' : ''}`} ref={phoneRef}>
                            <div className="vd-screen">
                                <span className="vd-island" aria-hidden="true"></span>
                                <div className="vd-status" aria-hidden="true">
                                    <b>9:41</b>
                                    <svg viewBox="0 0 66 12">
                                        <g fill="currentColor">
                                            <rect x="0" y="8" width="3" height="4" rx="1" />
                                            <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                                            <rect x="10" y="3" width="3" height="9" rx="1" />
                                            <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
                                        </g>
                                        <path
                                            d="M31 3.2a9.6 9.6 0 0 1 12 0M33.4 6.1a5.6 5.6 0 0 1 7.2 0"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                        />
                                        <circle cx="37" cy="10" r="1.6" fill="currentColor" />
                                        <rect
                                            x="48.5"
                                            y="0.8"
                                            width="15"
                                            height="10.4"
                                            rx="3"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeOpacity=".45"
                                            strokeWidth="1.2"
                                        />
                                        <rect x="50.5" y="2.8" width="11" height="6.4" rx="1.6" fill="currentColor" />
                                        <rect
                                            x="64.4"
                                            y="4.2"
                                            width="1.4"
                                            height="3.6"
                                            rx=".7"
                                            fill="currentColor"
                                            fillOpacity=".45"
                                        />
                                    </svg>
                                </div>
                                <div className="vd-app" aria-hidden="true">
                                    <span>
                                        <img src="/assets/lawyer/cheon-avatar.webp" alt="" width={144} height={144} />
                                    </span>
                                    <p>
                                        <b>천찬희 대표변호사</b>
                                        <small>채움회생 · 개인회생 답변 영상</small>
                                    </p>
                                </div>
                                <p className="vd-head" aria-hidden="true">
                                    <small>
                                        Q{cur + 1} · {q.tag}
                                    </small>
                                    <b>{q.q}</b>
                                </p>
                                <div className="vd-clip">
                                    <video
                                        ref={videoRef}
                                        src={src(QS[0].v)}
                                        poster={poster(QS[0].v)}
                                        preload="none"
                                        playsInline
                                    ></video>
                                    <button
                                        type="button"
                                        className="vd-big"
                                        aria-label={`영상 재생: ${q.q} (${q.len})`}
                                        onClick={() => play(cur)}
                                    >
                                        <span>
                                            <i aria-hidden="true"></i>답변 듣기 <em>{q.len}</em>
                                        </span>
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    className="vd-next"
                                    aria-label={`다음 질문 영상 재생: ${nq.q}`}
                                    onClick={() => play(nextI)}
                                >
                                    다음 질문 <em>Q{nextI + 1}</em>
                                </button>
                                <i className="vd-home" aria-hidden="true"></i>
                            </div>
                        </div>
                    </div>
                    <div className="vd-side reveal">
                        <ol className="vd-list">
                            {QS.map((item, i) => (
                                <li key={item.v}>
                                    <button
                                        type="button"
                                        className="vd-q"
                                        aria-current={i === cur ? 'true' : 'false'}
                                        onClick={() => {
                                            play(i);
                                            nudge();
                                        }}
                                    >
                                        <span className="vd-n">Q{i + 1}</span>
                                        <span className="vd-txt">
                                            <small>{item.tag}</small>
                                            <span className="vd-full">{item.q}</span>
                                        </span>
                                        <span className="vd-len">
                                            <i className="vd-eq" aria-hidden="true">
                                                <b></b>
                                                <b></b>
                                                <b></b>
                                            </i>
                                            {item.len}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <a className="vd-more" href="#consult">
                            내 경우는 어떤지 상담받아 보기
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionVideos;
