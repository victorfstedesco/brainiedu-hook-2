import { useState } from "react";

function d2() {
    const [perfil, setPerfil] = useState({
        nome: "Victor",
        cargo: "Desenvolvedor Front-end"
    });
    function handleClick() {
        if (perfil.cargo === "Desenvolvedor Front-end") {
             setPerfil(prev => ({ ...prev, cargo: "Desenvolvedor Back-End" }));
        } else {
             setPerfil(prev => ({ ...prev, cargo: "Desenvolvedor Front-End" }));
        }
    }
    return (
        <>
            <h1>{perfil.nome}</h1>
            <h2>{perfil.cargo}</h2>

            <button type="button" className="p-6 bg-blue-500 cursor-pointer" onClick={handleClick}>Mudar Cargo</button>
        </>
    );
}

export default d2;
