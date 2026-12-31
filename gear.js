// Sample data. Prices are made-up demo rates in NPR per day.
// s = seasons (omit = all), min = shortest trek in days, rent = daily price if the shop rents it
window.GEAR = [
 {id:"boots",name:"Trekking boots"},
 {id:"backpack",name:"Backpack (40–60 L)",rent:150},
 {id:"daypack",name:"Small daypack",min:7,rent:80},
 {id:"socks",name:"Trekking socks",per:3},
 {id:"shirts",name:"Quick-dry shirts",per:4},
 {id:"fleece",name:"Fleece layer"},
 {id:"down",name:"Down jacket",s:["autumn","winter","spring"],rent:200},
 {id:"bag",name:"Sleeping bag",min:7,rent:150},
 {id:"rain",name:"Rain jacket",rent:100},
 {id:"cover",name:"Backpack rain cover",s:["monsoon","spring"],rent:40},
 {id:"gaiters",name:"Gaiters",s:["monsoon","winter"],rent:60},
 {id:"poles",name:"Trekking poles",rent:80},
 {id:"gloves",name:"Warm hat and gloves",s:["autumn","winter","spring"]},
 {id:"sun",name:"Sun hat and sunglasses"},
 {id:"lamp",name:"Headlamp",rent:50},
 {id:"bottles",name:"Water bottles"}
];
