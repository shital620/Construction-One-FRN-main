export const getCitySuggestions = async (input) => {
    if (!input || input.length < 2) return [];
    try {
        const API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio';
        const encodedInput = encodeURIComponent(input);
        const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodedInput}&key=${API_KEY}&components=country:in&types=(cities)`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.status === 'OK') {
            return data.predictions.map(p => ({
                id: p.place_id,
                title: p.structured_formatting.main_text,
                subtitle: p.structured_formatting.secondary_text,
                fullAddress: p.description,
            }));
        }
        return [];
    } catch (error) {
        console.log('❌ City Autocomplete error:', error);
        return [];
    }
};