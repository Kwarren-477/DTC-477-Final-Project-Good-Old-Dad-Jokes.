
//dad joke site functions//

//dad joke api//

const jokeurl = 'https://dad-jokes-by-api-ninjas.p.rapidapi.com/v1/dadjokes';
const jokeoptions = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'be6a03c956mshaee959d6d0ade22p1fb573jsna6b7c2d29696',
        'x-rapidapi-host': 'dad-jokes-by-api-ninjas.p.rapidapi.com',
        'Content-Type': 'application/json'
    }
};

/*urband dictoanry api*/

const slangurl = 'https://urban-dictionary7.p.rapidapi.com/v0/define?term=';
const slangoptions = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'be6a03c956mshaee959d6d0ade22p1fb573jsna6b7c2d29696',
        'x-rapidapi-host': 'urban-dictionary7.p.rapidapi.com',
        'Content-Type': 'application/json'
    }
};




//function to get remote JSON Data//
async function getData(url, options) {
    try {
        const response = await fetch(url, options);
        if (response.ok) {
            const result = await response.json();
            return result;
        } else {
            throw (response.status);
        }
    } catch (error) {
        console.error(error);
    }
}


/*make function to get jokes*/
function getJokes() {

    // clear previous joke, if any
    document.querySelector("#jokeText").innerHTML = "";
    document.querySelector("#jokeText").classList.remove("textAnimate");

    // fetch new joke
    getData(jokeurl, jokeoptions).then(function (result) {

        console.log(result);
        document.querySelector("#jokeText").innerHTML = result[0].joke;
        document.querySelector("#jokeText").classList.add("textAnimate");

    });

}




/*save Joke function*/

function saveJokes() {
    var copytext = document.getElementById("jokeText").innerText;
    navigator.clipboard.writeText(copytext);
    alert("Copied the text: ");
}

/*Dictonary Def Area*/

function slangSearch(event) {

    let slangWord = document.querySelector("#search").value;
    let slangSearchURL = slangurl + slangWord;

    /*fetch new slang*/
    getData(slangSearchURL, slangoptions).then(function (result) {

        console.log(result);

        document.querySelector("#slangHeading h1").innerHTML = slangWord;
        document.querySelector("#slangHeading h2").innerHTML = result.list[0].definition;


    });



}


/* laugh track*/
const button = document.getElementById('newJoke');
const audio = document.getElementById('laughTrack');

/* laugh track funcitional*/

if (button) button.addEventListener('click', () => {
    // Restart sound if clicked rapidly
    audio.currentTime = 0;
    audio.play();
});





/*loading DOM code*/

document.addEventListener("DOMContentLoaded", function () {

    let getNewJoke = document.getElementById("newJoke");
    if (getNewJoke) {

        getJokes();

        document.getElementById("newJoke").addEventListener("click", function () {
            getJokes();
        });

        document.getElementById("copyJoke").addEventListener("click", function () {
            saveJokes();
        });
    }

    let slangSearchForm = document.getElementById("slangSearch");
    if (slangSearchForm) {
        slangSearchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            console.log("started slang function");
            slangSearch();
        });
    }

});