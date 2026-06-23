// npm install uuid
import React, { Fragment, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { NoteForm } from "./NoteForm";
import { NoteGrid } from "./NoteGrid";

export function PostItApp() {
    const KEY = "postit-notas";

    // listaNotes: estado que almacena el array de notas
    // setListaNotas: función que actualiza el estado
    const [listaNotas, setListaNotas] = useState([]);

    // Cargar notas desde el localStorage en el primer renderizado
    useEffect(() => {
        const notasJson = localStorage.getItem(KEY);
        const notasStorage = JSON.parse(notasJson);
        if (notasStorage && notasStorage.length > 0) {
            setListaNotas((notasAnteriores) => {
                return [...notasAnteriores, ...notasStorage];
            });
        }
    }, []);

    // Guardar notas en el localStorage cada vez que el estado cambia
    useEffect(() => {
        localStorage.setItem(KEY, JSON.stringify(listaNotas));
    }, [listaNotas]);

    function agregarNota(datos) {
        const nuevaNota = {
            id: uuidv4(),
            titulo: datos.titulo,
            descripcion: datos.descripcion,
            importante: datos.importante
        };
        // El operador spread copia el array anterior y agrega la nueva nota
        setListaNotas((notasAnteriores) => {
            return [...notasAnteriores, nuevaNota];
        });
    }

    function eliminarNota(id) {
        setListaNotas((notasAnteriores) => {
            return notasAnteriores.filter((nota) => nota.id !== id);
        });
    }

    return (
        <Fragment>
            <h1 className="fw-bold">Post It Simulator!</h1>
            <NoteForm onAgregar={agregarNota} />
            <NoteGrid notas={listaNotas} onEliminar={eliminarNota} />
        </Fragment>
    );
}
