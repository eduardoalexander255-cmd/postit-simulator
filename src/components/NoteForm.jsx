import React, { Fragment, useRef, useState } from "react";

export function NoteForm({ onAgregar }) {
    // useRef permite acceder a los valores del formulario sin re-renderizar
    const titulo = useRef();
    const descripcion = useRef();
    const importante = useRef();

    // Estado para mostrar el mensaje de error de validación
    const [error, setError] = useState("");

    function handleAgregar() {
        const valorDesc = descripcion.current.value.trim();
        const valorTitulo = titulo.current.value.trim();

        // Validación: descripción es obligatoria
        if (valorDesc === "") {
            setError("La descripción es obligatoria.");
            return;
        }

        setError("");

        // Construir objeto nota y enviarlo al componente padre
        onAgregar({
            titulo: valorTitulo || "Sin título",
            descripcion: valorDesc,
            importante: importante.current.checked
        });

        // Limpiar formulario
        titulo.current.value = "";
        descripcion.current.value = "";
        importante.current.checked = false;
    }

    return (
        <Fragment>
            <div className="input-group mt-3 mb-1 flex-wrap gap-2">
                <input
                    ref={titulo}
                    type="text"
                    className="form-control"
                    placeholder="Título"
                    maxLength={60}
                />
                <input
                    ref={descripcion}
                    type="text"
                    className="form-control"
                    placeholder="Descripción *"
                    maxLength={200}
                />
                <div className="input-group-text">
                    <input
                        ref={importante}
                        type="checkbox"
                        className="form-check-input me-1"
                        id="chkImportante"
                    />
                    <label htmlFor="chkImportante" className="mb-0">Importante!</label>
                </div>
                <button onClick={handleAgregar} className="btn btn-dark ms-1">
                    AGREGAR
                </button>
            </div>
            {error && (
                <div className="text-danger small mb-2">{error}</div>
            )}
        </Fragment>
    );
}
