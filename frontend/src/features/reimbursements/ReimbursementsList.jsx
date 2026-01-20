import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { ReimbursementsAPI } from './services/api';

const ReimbursementsList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Description', key: 'offence_description' },
        { header: 'Active', key: 'active', render: (r) => (
            <span className={`px-2 py-1 rounded text-xs ${r.active === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {r.active}
            </span>
        )}
    ];

    return (
        <GenericList 
            title="Reimbursements" 
            api={ReimbursementsAPI} 
            columns={columns} 
            basePath="/reimbursements" 
            breadcrumbs={['Reimbursements', 'List']}
        />
    );
};

export default ReimbursementsList;
