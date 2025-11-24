function recomendar(genero){
let edadPersona = document.getElementById("edad").value;
let peliculaRecomendada = document.getElementById("recomendacion");

switch(genero){
     case 'drama':
        if (edadPersona < 13)
        peliculaRecomendada.textContent = ("Con amor Simon");
        else{
            if (edadPersona < 16)
            peliculaRecomendada.textContent = ("Bendita adolescencia");
        else{
            peliculaRecomendada.textContent = ("Taxi Driver");
        }
        }
        break;

    case 'comedia':
        if (edadPersona < 13)
        peliculaRecomendada.textContent = ("Back to the Future");
        else{
            if (edadPersona < 16)
            peliculaRecomendada.textContent = ("The Truman Show");
        else{
            peliculaRecomendada.textContent = ("The Wolf of Wall Street");
        }
        }
        break;

    case 'musical':
        if (edadPersona < 13)
        peliculaRecomendada.textContent = ("La La Land");
        else{
            if (edadPersona < 16)
            peliculaRecomendada.textContent = ("Los Miserables");
        else{
            peliculaRecomendada.textContent = ("The Rocky Horror Picture Show");
        }      
        }
        break;

    case 'crimen':
        if (edadPersona < 13)
        peliculaRecomendada.textContent = ("No hay opciones disponibles");
        else{
            if (edadPersona < 16)
            peliculaRecomendada.textContent = ("El Secreto de tus ojos");
        else{
            peliculaRecomendada.textContent = ("El Padrino");
        }        
        }
        break;



}



       

    }
