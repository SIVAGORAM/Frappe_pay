import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { EmployerCostsAPI } from './services/api';

const EmployerCostsList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Description', key: 'description' }
    ];

    return (
        <GenericList 
            title="Employer Costs" 
            api={EmployerCostsAPI} 
            columns={columns} 
            basePath="/employer-costs" 
            breadcrumbs={['Employer Costs', 'List']}
        />
    );
};

export default EmployerCostsList;
