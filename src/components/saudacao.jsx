import React from 'react'

export default function Saudacao( logado ) {
    return (
        <div>
            {

                logado
                    ? <p>Você está logado!</p>

                    : <p>Faça login para acessar o conteúdo</p>}

        </div>
    )
}

