import React, { useEffect, useRef, useState } from 'react';

const ErrorPage = () => {
    const canvasRef = useRef(null);
    const [glitchActive, setGlitchActive] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;
        let particles = [];

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 80, 60, ${p.opacity})`;
                ctx.fill();
            });

            particles.forEach((a, i) => {
                particles.slice(i + 1).forEach(b => {
                    const dist = Math.hypot(a.x - b.x, a.y - b.y);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(255, 80, 60, ${0.08 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });

            animId = requestAnimationFrame(draw);
        };
        draw();

        const glitchInterval = setInterval(() => {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 200);
        }, 3500);

        return () => {
            cancelAnimationFrame(animId);
            clearInterval(glitchInterval);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div style={styles.root}>
            <canvas ref={canvasRef} style={styles.canvas} />

            <div style={styles.container}>
                <div style={styles.codeBlock}>
                    <span style={styles.codeLabel}>STATUS CODE</span>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <h1 style={{
                            ...styles.errorCode,
                            ...(glitchActive ? styles.glitch : {}),
                        }}>
                            404
                        </h1>
                        {glitchActive && (
                            <>
                                <h1 style={{ ...styles.errorCode, ...styles.glitchR }}>404</h1>
                                <h1 style={{ ...styles.errorCode, ...styles.glitchB }}>404</h1>
                            </>
                        )}
                    </div>
                </div>

                <div style={styles.divider} />

                <h2 style={styles.title}>Page not found</h2>
                <p style={styles.subtitle}>
                    The resource you're looking for has vanished into the void —<br />
                    or perhaps it never existed at all.
                </p>

                <div style={styles.actions}>
                    <button
                        style={styles.primaryBtn}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = '#ff503c';
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.borderColor = '#ff503c';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#ff503c';
                            e.currentTarget.style.borderColor = '#ff503c';
                        }}
                        onClick={() => window.history.back()}
                    >
                        ← Go back
                    </button>
                    <button
                        style={styles.secondaryBtn}
                        onMouseEnter={e => {
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                        }}
                        onClick={() => window.location.href = '/'}
                    >
                        Home
                    </button>
                </div>

                <div style={styles.meta}>
                    <span style={styles.metaItem}>ERR_NOT_FOUND</span>
                    <span style={styles.metaDot}>·</span>
                    <span style={styles.metaItem}>{new Date().toUTCString()}</span>
                </div>
            </div>
        </div>
    );
};

const styles = {
    root: {
        position: 'relative',
        minHeight: '100vh',
        background: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'DM Mono', 'Fira Code', monospace",
        overflow: 'hidden',
    },
    canvas: {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
    },
    container: {
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        padding: '2rem',
        maxWidth: '560px',
    },
    codeBlock: {
        marginBottom: '1.5rem',
    },
    codeLabel: {
        display: 'block',
        fontSize: '11px',
        letterSpacing: '0.2em',
        color: 'rgba(255,80,60,0.6)',
        marginBottom: '0.5rem',
        fontFamily: "'DM Mono', monospace",
    },
    errorCode: {
        fontSize: 'clamp(6rem, 18vw, 11rem)',
        fontWeight: '700',
        color: '#ff503c',
        margin: '0',
        lineHeight: 1,
        letterSpacing: '-0.04em',
        fontFamily: "'DM Mono', monospace",
        position: 'relative',
    },
    glitch: {
        textShadow: '3px 0 #00ffff, -3px 0 #ff00ff',
    },
    glitchR: {
        position: 'absolute',
        top: 0,
        left: '2px',
        color: 'rgba(255,0,80,0.5)',
        pointerEvents: 'none',
        clipPath: 'inset(20% 0 60% 0)',
    },
    glitchB: {
        position: 'absolute',
        top: 0,
        left: '-2px',
        color: 'rgba(0,200,255,0.4)',
        pointerEvents: 'none',
        clipPath: 'inset(60% 0 10% 0)',
    },
    divider: {
        width: '40px',
        height: '1px',
        background: 'rgba(255,80,60,0.4)',
        margin: '1.5rem auto',
    },
    title: {
        fontSize: '1.35rem',
        fontWeight: '500',
        color: '#fff',
        margin: '0 0 0.75rem',
        letterSpacing: '-0.01em',
        fontFamily: "'DM Sans', sans-serif",
    },
    subtitle: {
        fontSize: '0.875rem',
        color: 'rgba(255,255,255,0.4)',
        lineHeight: 1.8,
        margin: '0 0 2.5rem',
        fontFamily: "'DM Sans', sans-serif",
    },
    actions: {
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
        marginBottom: '2.5rem',
    },
    primaryBtn: {
        padding: '10px 24px',
        fontSize: '13px',
        fontFamily: "'DM Mono', monospace",
        letterSpacing: '0.04em',
        background: 'transparent',
        color: '#ff503c',
        border: '1px solid #ff503c',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
    },
    secondaryBtn: {
        padding: '10px 24px',
        fontSize: '13px',
        fontFamily: "'DM Mono', monospace",
        letterSpacing: '0.04em',
        background: 'transparent',
        color: 'rgba(255,255,255,0.45)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
    },
    meta: {
        display: 'flex',
        gap: '8px',
        justifyContent: 'center',
        alignItems: 'center',
    },
    metaItem: {
        fontSize: '10px',
        letterSpacing: '0.12em',
        color: 'rgba(255,255,255,0.18)',
        fontFamily: "'DM Mono', monospace",
    },
    metaDot: {
        color: 'rgba(255,255,255,0.18)',
        fontSize: '10px',
    },
};

export default ErrorPage;