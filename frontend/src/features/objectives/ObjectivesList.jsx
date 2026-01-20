import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { ObjectivesAPI } from './services/api';

const ObjectivesList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Weight', key: 'weight' },
        { header: 'Active', key: 'active', render: (r) => (
            <span className={`px-2 py-1 rounded text-xs ${r.active === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {r.active}
            </span>
        )}
    ];

    return (
        <GenericList 
            title="Objectives" 
            api={ObjectivesAPI} 
            columns={columns} 
            basePath="/objectives" 
            breadcrumbs={['Objectives', 'List']}
        />
    );
};

export default ObjectivesList;
