import React from 'react'
import { Link, useLocation, useParams } from 'react-router'
import './WorkspaceScreen.css'

export default function WorkspaceScreen() {
    const { workspace_id } = useParams()
    const location = useLocation()
    const espacio = location.state?.espacio

    return (
        <div className="workspace-screen">
            <header className="workspace-screen-header">
                <Link className="workspace-screen-brand" to="/home">
                    <span className="workspace-screen-brand-dot" aria-hidden="true" />
                    <span>Slack</span>
                </Link>
            </header>

            <main className="workspace-screen-main">
                <div className="workspace-screen-card">
                    <p className="workspace-screen-eyebrow">Espacio de trabajo</p>
                    <h1 className="workspace-screen-title">
                        {espacio?.titulo || 'Tu espacio de trabajo'}
                    </h1>
                    {espacio?.descripcion && (
                        <p className="workspace-screen-description">{espacio.descripcion}</p>
                    )}
                    <p className="workspace-screen-id">
                        ID: {workspace_id}
                    </p>
                    <Link className="workspace-screen-back" to="/home">
                        ← Volver a mis espacios de trabajo
                    </Link>
                </div>
            </main>
        </div>
    )
}