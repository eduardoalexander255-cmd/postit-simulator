import React, { Fragment } from "react";
import { NoteCard } from "./NoteCard";

export function NoteGrid({ notas, onEliminar }) {
    // Si no hay notas se muestra un mensaje invitando a agregar
    if (notas.length === 0) {
        return (
            <div className="alert alert-secondary mt-3 text-center">
                No hay notas todavía. ¡Agrega tu primera nota arriba!
            </div>
        );
    }

    return (
        <Fragment>
            {/* 
                Bootstrap grid responsive:
                - col-12:    1 nota por fila en móviles
                - col-sm-6:  2 notas por fila en tablets
                - col-lg-3:  4 notas por fila en pantallas grandes
            */}
            <div className="row g-3 mt-2">
                {notas.map((nota) => (
                    <div key={nota.id} className="col-12 col-sm-6 col-lg-3">
                        <NoteCard nota={nota} onEliminar={onEliminar} />
                    </div>
                ))}
            </div>
        </Fragment>
    );
}
