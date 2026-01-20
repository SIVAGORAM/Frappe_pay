import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { StatutoryInterestAPI } from './services/api';

const StatutoryInterestList = () => {
    const columns = [
        { header: 'Name', key: 'name' }
    ];

    return (
        <GenericList 
            title="Statutory Interest" 
            api={StatutoryInterestAPI} 
            columns={columns} 
            basePath="/statutory-interest" 
            breadcrumbs={['Statutory Interest', 'List']}
        />
    );
};

export default StatutoryInterestList;
