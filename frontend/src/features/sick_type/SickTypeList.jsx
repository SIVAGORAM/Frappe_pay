import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { SickTypeAPI } from './services/api';

const SickTypeList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Offence Description', key: 'offence_description' }
    ];

    return (
        <GenericList 
            title="Sick Type" 
            api={SickTypeAPI} 
            columns={columns} 
            basePath="/sick-type" 
            breadcrumbs={['Sick Type', 'List']}
        />
    );
};

export default SickTypeList;
