import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { ThirdPartyLoansAPI } from './services/api';

const ThirdPartyLoansList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Code', key: 'code' },
        { header: 'Contact Person', key: 'contact_person' },
        { header: 'Phone', key: 'phone_no' }
    ];

    return (
        <GenericList 
            title="Third Party Loans" 
            api={ThirdPartyLoansAPI} 
            columns={columns} 
            basePath="/third-party-loans" 
            breadcrumbs={['Third Party Loans', 'List']}
        />
    );
};

export default ThirdPartyLoansList;
