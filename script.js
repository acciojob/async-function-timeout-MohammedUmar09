//your JS code here. If required.
let btn = document.getElementById("btn");
btn.addEventListener("click", submitFunc);

async function submitFunc(){
	let txt = document.getElementById("text").value;
	let delayBy = document.getElementById("delay").value;
	
	let myPromise = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve(txt);
		},delayBy);
	});

	let res = await myPromise;
	document.getElementById("output").innerHTML = res;
}