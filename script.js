document.addEventListener("DOMContentLoaded", function (){
    const searchButton = document.getElementById("search-button");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.querySelector(".easy-label");
    const mediumLabel = document.querySelector(".medium-label");
    const hardLabel = document.querySelector(".hard-label");
    const cardsStatsContainer = document.querySelector(".stats-cards");

    // returns true or false based on regex
    function validateUsername(username){
        if(username.trim() === ""){
            alert("Username must not be left empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_]{3,16}$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert("Invalid username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username){
        try{
            searchButton.innerHTML = "Searching ...";
            searchButton.disabled = true;

            const proxyURL = 'https://cors-anywhere.herokuapp.com/';
            const targetURL = 'https://leetcode.com/graphql/';

            // feth url = proxy + target

            const myHeaders = new Headers();
            myHeaders.append("content-type", "application/json");

            const graphql = JSON.stringify({
                query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
                variables: {"username": `${username}`}
            })
            const requestOptions = {
                method: "POST",
                headers : myHeaders,
                body : graphql,
                redirect : "follow"
            };

            const response = await fetch(proxyURL + targetURL, requestOptions);
            if(!response.ok){
                throw new Error("Unable to reach user details");
            }
            const data = await response.json();
            console.log("logging data : " + data);

            displayUserData(data);
        }
        catch(error){
            statsContainer.innerHTML = `<p>no data found</p>`;
        }
        finally{
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    searchButton.addEventListener('click', function (){
        const username = usernameInput.value;
        // alert("logging in as : " + username);
        if(validateUsername(username)){
            fetchUserDetails(username);
        }
    })
});