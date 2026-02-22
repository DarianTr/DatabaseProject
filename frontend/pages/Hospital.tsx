import React, { useState } from 'react';
// import '../styles.css'; // Import CSS file

interface SearchResult {
    id: number;
    name: string;
    description: string;
}

export default function HospitalWebsite(){
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
        // Your search logic here, e.g., fetching data from an API
        // For now, let's just simulate some search results
        const dummyData: SearchResult[] = [
            { id: 1, name: 'Doctors', description: 'Find a doctor by name or specialization' },
            { id: 2, name: 'Departments', description: 'Discover our medical departments' },
            { id: 3, name: 'Services', description: 'Explore medical services we offer' },
        ];
        const filteredResults = dummyData.filter(result =>
            result.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSearchResults(filteredResults);
    };

    return (
        <div className="hospital-website">
            <h1>Hospital Website</h1>
            <input
                className="search-input"
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={handleSearch}
            />
            <ul className="search-results">
                {searchResults.map(result => (
                    <li key={result.id} className="search-item">
                        <h2>{result.name}</h2>
                        <p>{result.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};
