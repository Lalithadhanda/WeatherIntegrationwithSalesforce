public with sharing class weatherApi {

    @AuraEnabled
    public static String weatherApiMethod(String city) {

        Http httpObj = new Http();
        HttpRequest req = new HttpRequest();

        // Correct URL based on your Named Credential
        req.setEndpoint('callout:WeatherAPI/current.json?key=a232c9871af94cd99f765436252611&q=' + city);
        req.setMethod('GET');

        HttpResponse res = httpObj.send(req);

        return res.getBody();
    }
}