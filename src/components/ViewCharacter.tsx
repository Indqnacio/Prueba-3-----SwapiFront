import type { Character } from "../schemas/CharactersSchema";

const ViewCharacter = ({ data }: { data: Character }) => {
    return (

        <h1>soy el personaje {data.name}</h1>
    )


}

export default ViewCharacter;