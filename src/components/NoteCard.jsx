import React from "react";

export function NoteCard({ nota, onEliminar }) {
    // Estilos inline para simular el aspecto de post-it
    // Las notas importantes se muestran en rojo, las normales en amarillo
    const estiloTarjeta = {
        backgroundColor: nota.importante ? "#e8443a" : "#f5e642",
        borderRadius: "2px",
        minHeight: "140px",
        boxShadow: "4px 4px 10px rgba(0,0,0,0.3)",
        position: "relative",
        padding: "14px 14px 24px"
    };

    const estiloTitulo = {
        fontWeight: "bold",
        fontSize: "14px",
        marginBottom: "8px",
        paddingRight: "24px",
        wordBreak: "break-word",
        color: nota.importante ? "#fff" : "#222"
    };

    const estiloDesc = {
        fontSize: "13px",
        lineHeight: "1.5",
        wordBreak: "break-word",
        color: nota.importante ? "#ffe0de" : "#333"
    };

    const estiloBtnEliminar = {
        position: "absolute",
        top: "8px",
        right: "8px",
        width: "22px",
        height: "22px",
        borderRadius: "50%",
        border: "none",
        background: "rgba(0,0,0,0.25)",
        color: "#fff",
        fontSize: "16px",
        lineHeight: "1",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0
    };

    return (
        <div style={estiloTarjeta}>
            <button
                style={estiloBtnEliminar}
                onClick={() => onEliminar(nota.id)}
                title="Eliminar nota"
                aria-label={`Eliminar nota: ${nota.titulo}`}
            >
                ×
            </button>
            <div style={estiloTitulo}>{nota.titulo}</div>
            <div style={estiloDesc}>{nota.descripcion}</div>
        </div>
    );
}
