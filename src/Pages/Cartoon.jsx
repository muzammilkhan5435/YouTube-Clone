import React, { useEffect } from 'react'
import { useAppContext } from '../Context/AppContext';
import Loader from '../Components/Loader';

const Cartoon = () => {
    const { results, loadCharacters, loading, characters } = useAppContext();

    useEffect(() => {
      loadCharacters();
    }, []);
  
    if (loading) return <Loader />;
  return (
    <div>
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 mt-2">
          {characters.map((char) => (
            <div
              key={char.id}
              className=" rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
            >
              <img
                src={char.image}
                alt={char.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <h2 className="font-bold text-lg">{char.name}</h2>
                <p className="text-sm text-gray-600">
                  {char.species} - {char.status}
                </p>
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}

export default Cartoon
