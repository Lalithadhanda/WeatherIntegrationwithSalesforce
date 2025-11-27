import { LightningElement } from 'lwc';
import weatherApiMethod from '@salesforce/apex/weatherApi.weatherApiMethod';

export default class WeatherApi extends LightningElement {
    weathercity;
    condition;
    imageUrl;
    handlechange(event){
        this.weathercity=event.target.value;
    }
    handleclick(){
        weatherApiMethod({city:this.weathercity})
            .then((response) => {
                console.log("Response:" + response);
                let parseResponse = JSON.parse(response);
                this.imageUrl=parseResponse.current.condition.icon;
                this.condition=parseResponse.current.condition.text;
            })
            .catch((error) => {
                this.condition = 'No matching location found.';
                console.log('Error:' + JSON.stringify(error));
            });
    }
}