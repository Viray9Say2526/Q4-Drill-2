function checkHeatIndex() {
    let temperature = Number(document.getElementById("tempInput").value);
    let Humidity = Number(document.getElementById("humidInput").value);
    let HeatIndex = temperature + (0.33 * Humidity) - 4;

if(HeatIndex >= 20 && HeatIndex <= 24) {
    document.getElementById("tempInput").style.borderColor = "green";
    window.alert("Comfortable / Cool");    
} 

else if(HeatIndex >= 25 && HeatIndex <= 27) {
    document.getElementById("tempInput").style.borderColor = "green";
    window.alert("Warm");    
} 

else if(HeatIndex >= 28 && HeatIndex <= 31) {
    document.getElementById("tempInput").style.borderColor = "green";
    window.alert("Hot");    
} 

else if(HeatIndex >= 32 && HeatIndex <= 35) {
    document.getElementById("tempInput").style.borderColor = "green";
    window.alert("Very Hot / Caution");    
} 

else if(HeatIndex > 35) {
    document.getElementById("tempInput").style.borderColor = "red";
    window.alert("Extreme Heat / Dangerous");
}
}