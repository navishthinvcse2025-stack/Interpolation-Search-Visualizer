// ==========================================
// DOM ELEMENTS
// ==========================================
console.log("Script Loaded");

const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

const arrayInput = document.getElementById("arrayInput");
const targetInput = document.getElementById("targetInput");

const arrayContainer = document.getElementById("arrayContainer");

const stepsContainer = document.getElementById("stepsContainer");

const binarySteps = document.getElementById("binarySteps");

const formulaExplanation =
document.getElementById("formulaExplanation");

const statusText =
document.getElementById("statusText");

const indexText =
document.getElementById("indexText");

const comparisonText =
document.getElementById("comparisonText");

const interpolationComparisons =
document.getElementById("interpolationComparisons");

const binaryComparisons =
document.getElementById("binaryComparisons");


// ==========================================
// SEARCH BUTTON
// ==========================================

searchBtn.addEventListener("click", async () => {


    let array = arrayInput.value.trim();

    let target = targetInput.value.trim();

    if(array === "" || target === ""){

        alert("Please enter both Array and Target.");

        return;

    }

    array = array
            .split(",")
            .map(item => Number(item.trim()));

    if(array.some(isNaN)){

        alert("Please enter valid numbers.");

        return;

    }

    target = Number(target);

    clearOutput();

    try{

        const response = await fetch("/search",{
            

            method:"POST",
            

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                array:array,
                target:target

            })
            

        });
        

        const data = await response.json();

        if(!data.success){

            alert(data.message);

            return;

        }

        displayArray(array);

        await animateInterpolation(

            data.result.interpolation

        );

        await animateBinary(

            data.result.binary

        );

        updateResult(

            data.result.interpolation

        );

        interpolationComparisons.innerText =
        data.result.interpolation.comparisons;

        binaryComparisons.innerText =
        data.result.binary.comparisons;

    }

    catch(error){

        console.log(error);

        alert("Unable to connect to Flask Server.");

    }

});


// ==========================================
// RESET BUTTON
// ==========================================

resetBtn.addEventListener("click",()=>{

    arrayInput.value="";

    targetInput.value="";

    clearOutput();

});


// ==========================================
// CLEAR OUTPUT
// ==========================================

function clearOutput(){

    arrayContainer.innerHTML="";

    stepsContainer.innerHTML=
    `
    <div class="step-card">

        Click <b>Visualize Search</b>
        to start.

    </div>
    `;

    binarySteps.innerHTML=
    `
    <div class="step-card">

        Binary Search steps
        will appear here.

    </div>
    `;

    formulaExplanation.innerHTML=
    `
    <div class="formula-step">

        Formula calculation
        will appear here.

    </div>
    `;

    statusText.innerText="Waiting...";

    indexText.innerText="-";

    comparisonText.innerText="-";

    interpolationComparisons.innerText="-";

    binaryComparisons.innerText="-";

}


// ==========================================
// UPDATE RESULT
// ==========================================

function updateResult(result){

    if(result.found){

        statusText.innerText="Target Found";

        indexText.innerText=result.index;

    }

    else{

        statusText.innerText="Target Not Found";

        indexText.innerText="-";

    }

    comparisonText.innerText=result.comparisons;

}
// ==========================================
// DISPLAY ARRAY
// ==========================================

function displayArray(array){

    arrayContainer.innerHTML = "";

    array.forEach((value,index)=>{

        const box = document.createElement("div");

        box.className = "array-box";

        box.id = "box-" + index;

        box.innerHTML = value;

        arrayContainer.appendChild(box);

    });

}


// ==========================================
// REMOVE HIGHLIGHT
// ==========================================

function clearHighlight(){

    const boxes = document.querySelectorAll(".array-box");

    boxes.forEach(box=>{

        box.classList.remove(

            "low",
            "high",
            "active",
            "found"

        );

    });

}


// ==========================================
// INTERPOLATION SEARCH ANIMATION
// ==========================================

async function animateInterpolation(result){

    const steps = result.steps;

    for(const step of steps){

        clearHighlight();

        const lowBox =
        document.getElementById("box-"+step.low);

        const highBox =
        document.getElementById("box-"+step.high);

        const posBox =
        document.getElementById("box-"+step.position);

        if(lowBox){

            lowBox.classList.add("low");

        }

        if(highBox){

            highBox.classList.add("high");

        }

        if(posBox){

            posBox.classList.add("active");

        }

        const card = document.createElement("div");

        card.className = "step";

        card.innerHTML = `

        <b>Low :</b> ${step.low}<br>

        <b>High :</b> ${step.high}<br>

        <b>Estimated Position :</b> ${step.position}<br>

        <b>Current Value :</b> ${step.value}<br><br>

        ${step.message}

        `;

        stepsContainer.appendChild(card);

        showFormula(step);

        await sleep(1800);

    }

    if(result.found){

        clearHighlight();

        const foundBox =
        document.getElementById("box-"+result.index);

        if(foundBox){

            foundBox.classList.add("found");

        }

    }

}
// ==========================================
// SHOW FORMULA
// ==========================================

function showFormula(step){

    formulaExplanation.innerHTML = "";

    const formulaCard = document.createElement("div");

    formulaCard.className = "formula-step";

    formulaCard.innerHTML = `

        <h3>Formula Calculation</h3>

        <br>

        <b>Formula:</b>

        <br><br>

        Position = Low +
        ((Target - Array[Low]) × (High - Low))
        /
        (Array[High] - Array[Low])

        <br><br>

        <b>Current Calculation</b>

        <br><br>

        <pre>${step.formula}</pre>

    `;

    formulaExplanation.appendChild(formulaCard);

}


// ==========================================
// SHOW FINAL MESSAGE
// ==========================================

function showFinalMessage(result){

    const card = document.createElement("div");

    card.className = "step";

    if(result.found){

        card.innerHTML = `

            <h3 style="color:green;">

                ✅ Target Found

            </h3>

            <br>

            Target is found at

            <b>Index ${result.index}</b>

            <br><br>

            Total Comparisons :

            <b>${result.comparisons}</b>

        `;

    }

    else{

        card.innerHTML = `

            <h3 style="color:red;">

                ❌ Target Not Found

            </h3>

            <br>

            The given element is not present
            in the array.

            <br><br>

            Total Comparisons :

            <b>${result.comparisons}</b>

        `;

    }

    stepsContainer.appendChild(card);

}


// ==========================================
// SMALL ANIMATION
// ==========================================

function animateCard(element){

    element.style.opacity = "0";

    element.style.transform = "translateY(20px)";

    setTimeout(()=>{

        element.style.opacity = "1";

        element.style.transform = "translateY(0px)";

    },100);

}


// ==========================================
// UPDATE RESULT CARD
// ==========================================

function updateResult(result){

    if(result.found){

        statusText.innerHTML =
        "✅ Target Found";

        indexText.innerHTML =
        result.index;

    }

    else{

        statusText.innerHTML =
        "❌ Target Not Found";

        indexText.innerHTML =
        "-";

    }

    comparisonText.innerHTML =
    result.comparisons;

    showFinalMessage(result);

}
// ==========================================
// BINARY SEARCH ANIMATION
// ==========================================

async function animateBinary(result){

    const steps = result.steps;

    for(const step of steps){

        const card = document.createElement("div");

        card.className = "step";

        card.innerHTML = `

            <b>Low :</b> ${step.low}<br><br>

            <b>High :</b> ${step.high}<br><br>

            <b>Middle :</b> ${step.mid}<br><br>

            <b>Current Value :</b> ${step.value}<br><br>

            <b>Explanation :</b>

            ${step.message}

        `;

        binarySteps.appendChild(card);

        animateCard(card);

        await sleep(1500);

    }

}


// ==========================================
// SLEEP FUNCTION
// ==========================================

function sleep(ms){

    return new Promise(resolve =>

        setTimeout(resolve, ms)

    );

}


// ==========================================
// RESET ARRAY COLORS
// ==========================================

function resetArrayColors(){

    const boxes = document.querySelectorAll(".array-box");

    boxes.forEach(box=>{

        box.classList.remove(

            "low",
            "high",
            "active",
            "found"

        );

    });

}


// ==========================================
// SHOW NOTIFICATION
// ==========================================

function showNotification(message){

    const notify = document.createElement("div");

    notify.style.position = "fixed";

    notify.style.top = "20px";

    notify.style.right = "20px";

    notify.style.background = "#2563eb";

    notify.style.color = "white";

    notify.style.padding = "15px 25px";

    notify.style.borderRadius = "8px";

    notify.style.fontWeight = "600";

    notify.style.zIndex = "9999";

    notify.style.boxShadow =
    "0 10px 20px rgba(0,0,0,.2)";

    notify.innerHTML = message;

    document.body.appendChild(notify);

    setTimeout(()=>{

        notify.remove();

    },2500);

}


// ==========================================
// ENTER KEY SUPPORT
// ==========================================

targetInput.addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        searchBtn.click();

    }

});


// ==========================================
// PAGE LOAD
// ==========================================

window.onload = ()=>{

    clearOutput();

};


// ==========================================
// SEARCH COMPLETED
// ==========================================

function finishSearch(result){

    if(result.found){

        showNotification(

            "✅ Target Found Successfully"

        );

    }

    else{

        showNotification(

            "❌ Target Not Found"

        );

    }

}


// ==========================================
// MODIFY updateResult()
// ==========================================

// Replace the LAST line inside updateResult()

// OLD:
// showFinalMessage(result);

// NEW:

// showFinalMessage(result);
// finishSearch(result);