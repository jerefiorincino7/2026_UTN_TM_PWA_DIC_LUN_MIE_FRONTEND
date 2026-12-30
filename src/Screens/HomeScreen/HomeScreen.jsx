import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import useAuth from '../../Hooks/useAuth'
import useRequest from '../../Hooks/useRequest'
import { getWorkspaces } from '../../services/workspaceService'
import './HomeScreen.css'

const PALETAS = [
    ['#36C5F0', '#2EB67D', '#ECB22E', '#E01E5A'],
    ['#E01E5A', '#ECB22E', '#36C5F0', '#2EB67D'],
    ['#2EB67D', '#ECB22E', '#E01E5A', '#36C5F0'],
    ['#ECB22E', '#E01E5A', '#2EB67D', '#36C5F0'],
    ['#36C5F0', '#E01E5A', '#2EB67D', '#ECB22E']
]

function obtenerPaleta (titulo = '', indice = 0){
    let hash = 0
    for (let i = 0; i < titulo.length; i++) {
        hash = (hash + titulo.charCodeAt(i) * (i + 1)) % PALETAS.length
    }
    return PALETAS[(hash + indice) % PALETAS.length]
}

function formatearMiembros (cantidad){
    const total = Number(cantidad) || 0
    return `${total} ${total === 1 ? 'miembro' : 'miembros'}`
}

function SlackLogo ({ className }) {
    return (
        <svg
            className={className}
            viewBox="0 0 127 127"
            role="img"
            aria-label="Slack"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z" fill="#E01E5A" />
            <path d="M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z" fill="#36C5F0" />
            <path d="M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z" fill="#2EB67D" />
            <path d="M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z" fill="#ECB22E" />
        </svg>
    )
}

function GridIcon () {
    return (
        <svg className="home-section-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <rect x="2" y="2" width="7" height="7" rx="1.2" fill="currentColor" />
            <rect x="11" y="2" width="7" height="7" rx="1.2" fill="currentColor" />
            <rect x="2" y="11" width="7" height="7" rx="1.2" fill="currentColor" />
            <rect x="11" y="11" width="7" height="7" rx="1.2" fill="currentColor" />
        </svg>
    )
}

function ArrowRightIcon ({ className }) {
    return (
        <svg className={className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path
                d="M4 10h11m0 0-4.2-4.2M15 10l-4.2 4.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function MemberIcon ({ color }) {
    return (
        <span className="home-member-icon" style={{ backgroundColor: color }} aria-hidden="true">
            <svg viewBox="0 0 16 16" focusable="false">
                <circle cx="8" cy="5.4" r="2.6" fill="#FFFFFF" />
                <path d="M3 13.2c.4-2.5 2.4-4 5-4s4.6 1.5 5 4Z" fill="#FFFFFF" />
            </svg>
        </span>
    )
}

function WorkspaceAvatar ({ titulo, indice }) {
    const [c1, c2, c3, c4] = obtenerPaleta(titulo, indice)

    return (
        <span
            className="home-workspace-avatar"
            style={{
                background: `conic-gradient(${c1} 0 25%, ${c2} 0 50%, ${c3} 0 75%, ${c4} 0)`
            }}
            aria-hidden="true"
        >
            <span className="home-workspace-avatar-dot" />
        </span>
    )
}

function PaperPlaneIcon () {
    return (
        <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
            <path d="M41 7 7 21.5l12.8 4.7L41 7Z" fill="#C98AF0" />
            <path d="M41 7 19.8 26.2 25 40 41 7Z" fill="#9B5DE5" />
            <path d="m19.8 26.2 9.4-7.5-5.5 10.5-3.9-3Z" fill="#E3C4FA" />
        </svg>
    )
}

export default function HomeScreen() {
    const navigate = useNavigate()
    const { access_token, user, cerrarSesion } = useAuth()
    const { loading, response, error, sendRequest } = useRequest()

    useEffect(
        () => {
            if (!access_token) {
                return
            }
            sendRequest(
                () => {
                    return getWorkspaces(access_token)
                }
            )
        },
        [access_token]
    )

    const espacios = response?.data?.espacios || []
    const cargando = loading || (!response && !error)

    function handleCerrarSesion (){
        cerrarSesion()
        navigate('/login')
    }

    function handleIngresar (espacio){
        navigate(`/workspace/${espacio._id}`, {
            state: { espacio }
        })
    }

    function handleReintentar (){
        sendRequest(
            () => {
                return getWorkspaces(access_token)
            }
        )
    }

    return (
        <div className="home-screen">
            <header className="home-hero">
                <nav className="home-nav" aria-label="Navegación principal">
                    <button
                        type="button"
                        className="home-brand"
                        onClick={() => navigate('/home')}
                        aria-label="Ir al inicio de Slack"
                    >
                        <SlackLogo className="home-brand-logo" />
                        <span className="home-brand-wordmark">Slack</span>
                    </button>

                    <div className="home-nav-user">
                        <span className="home-user-name">{user?.nombre}</span>
                        <button
                            type="button"
                            className="home-logout"
                            onClick={handleCerrarSesion}
                        >
                            Cerrar sesión
                        </button>
                    </div>
                </nav>

                <div className="home-greeting">
                    <h1 className="home-greeting-title">
                        ¡Hola de nuevo! <span aria-hidden="true">👋</span>
                    </h1>
                    <p className="home-greeting-subtitle">
                        Elige un espacio de trabajo para comenzar.
                    </p>
                </div>
            </header>

            <main className="home-content">
                <section className="home-workspaces" aria-labelledby="titulo-mis-espacios">
                    <h2 id="titulo-mis-espacios" className="home-section-title">
                        <GridIcon />
                        <span>Mis espacios de trabajo</span>
                    </h2>

                    <div className="home-card">
                        <div className="home-card-tabs" role="tablist" aria-label="Mis espacios de trabajo">
                            <button
                                type="button"
                                role="tab"
                                aria-selected="true"
                                className="home-tab home-tab--active"
                            >
                                Espacios de trabajo
                            </button>
                        </div>

                        <p className="home-list-caption">Listo para iniciar</p>

                        {
                            cargando && (
                                <p className="home-state" role="status" aria-live="polite">
                                    Cargando espacios de trabajo…
                                </p>
                            )
                        }

                        {
                            !cargando && error && (
                                <div className="home-state home-state--error" role="alert">
                                    <p>No pudimos cargar tus espacios de trabajo: {error}</p>
                                    <button
                                        type="button"
                                        className="home-retry-button"
                                        onClick={handleReintentar}
                                    >
                                        Reintentar
                                    </button>
                                </div>
                            )
                        }

                        {
                            !cargando && !error && espacios.length === 0 && (
                                <p className="home-state">Aun no tienes espacios de trabajo</p>
                            )
                        }

                        {
                            !cargando && !error && espacios.length > 0 && (
                                <ul className="home-list">
                                    {
                                        espacios.map(
                                            (espacio, indice) => {
                                                const paleta = obtenerPaleta(espacio.titulo, indice)
                                                return (
                                                    <li key={espacio._id}>
                                                        <button
                                                            type="button"
                                                            className="home-workspace-item"
                                                            onClick={() => handleIngresar(espacio)}
                                                        >
                                                            <WorkspaceAvatar
                                                                titulo={espacio.titulo}
                                                                indice={indice}
                                                            />
                                                            <span className="home-workspace-info">
                                                                <span className="home-workspace-name">
                                                                    {espacio.titulo}
                                                                </span>
                                                                <span className="home-workspace-members">
                                                                    <MemberIcon color={paleta[2]} />
                                                                    {formatearMiembros(espacio.cantidad_miembros)}
                                                                </span>
                                                            </span>
                                                            <span className="home-workspace-action">
                                                                <span>Iniciar</span>
                                                                <ArrowRightIcon className="home-workspace-arrow" />
                                                            </span>
                                                        </button>
                                                    </li>
                                                )
                                            }
                                        )
                                    }
                                </ul>
                            )
                        }

                        <div className="home-card-footer">
                            <button
                                type="button"
                                className="home-create-button"
                                onClick={() => navigate('/create-workspace')}
                            >
                                Crear un nuevo espacio de trabajo
                            </button>
                            <p className="home-footer-help">
                                ¿No encuentras tu espacio de trabajo?{' '}
                                <button
                                    type="button"
                                    className="home-footer-link"
                                    onClick={handleCerrarSesion}
                                >
                                    Prueba con otro correo electrónico
                                </button>
                            </p>
                        </div>
                    </div>
                </section>

                <aside className="home-sidebar" aria-label="Invitaciones">
                    <h2 className="home-section-title">
                        <span className="home-sidebar-app" aria-hidden="true">
                            <span />
                        </span>
                        <span>{user?.nombre || 'Slack'}</span>
                    </h2>

                    <div className="home-invite-card">
                        <div className="home-invite-text">
                            <h3>Invitar socios externos.</h3>
                            <p>Agiliza el trabajo con equipos externos.</p>
                            <a
                                className="home-invite-button"
                                href="mailto:?subject=Invitaci%C3%B3n%20a%20Slack&body=Te%20invito%20a%20sumarte%20a%20nuestro%20espacio%20de%20trabajo%20en%20Slack."
                            >
                                Invitar socios
                            </a>
                        </div>
                        <div className="home-invite-illustration" aria-hidden="true">
                            <PaperPlaneIcon />
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    )
}