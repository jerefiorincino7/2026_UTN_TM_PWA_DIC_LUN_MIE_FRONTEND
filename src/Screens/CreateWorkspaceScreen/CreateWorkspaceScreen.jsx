import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { createWorkspace } from '../../services/workspaceService'
import './CreateWorkspaceScreen.css'

export default function CreateWorkspaceScreen() {
    const navigate = useNavigate()
    const { access_token } = useAuth()

    const { formState, onChangeInput } = useForm({
        title: '',
        description: ''
    })

    const { loading, response, error, sendRequest } = useRequest()

    function handleSubmit (event){
        event.preventDefault()

        sendRequest(
            () => {
                return createWorkspace(
                    access_token,
                    formState.title,
                    formState.description
                )
            }
        )
    }

    useEffect(
        () => {
            if (response && response.ok && response.data?.espacio) {
                navigate(`/workspace/${response.data.espacio._id}`, {
                    state: { espacio: response.data.espacio }
                })
            }
        },
        [response, navigate]
    )

    return (
        <div className="create-workspace-screen">
            <main className="create-workspace-card">
                <Link className="create-workspace-back" to="/home">
                    ← Volver a mis espacios de trabajo
                </Link>

                <h1 className="create-workspace-title">
                    Creá un nuevo espacio de trabajo
                </h1>
                <p className="create-workspace-subtitle">
                    Los espacios de trabajo son donde tu equipo se comunica y colabora.
                </p>

                <form
                    className="create-workspace-form"
                    onSubmit={handleSubmit}
                    aria-busy={loading}
                >
                    <div className="create-workspace-field">
                        <label className="create-workspace-label" htmlFor="title">
                            ¿Cuál es el nombre del espacio de trabajo?
                        </label>
                        <input
                            className="create-workspace-input"
                            type="text"
                            id="title"
                            name="title"
                            value={formState.title}
                            onChange={onChangeInput}
                            placeholder="Ej.: UTN PW"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="create-workspace-field">
                        <label className="create-workspace-label" htmlFor="description">
                            ¿De qué se va a hablar en este espacio? (opcional)
                        </label>
                        <textarea
                            className="create-workspace-input create-workspace-textarea"
                            id="description"
                            name="description"
                            value={formState.description}
                            onChange={onChangeInput}
                            placeholder="Ej.: Proyectos, clases y novedades del equipo"
                            rows={3}
                            disabled={loading}
                        />
                    </div>

                    {
                        error && !loading && (
                            <p className="create-workspace-alert" role="alert">
                                Error: {error}
                            </p>
                        )
                    }

                    <button
                        className="create-workspace-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Creando…' : 'Crear espacio de trabajo'}
                    </button>
                </form>
            </main>
        </div>
    )
}