import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { AssetListAPI } from './services/api';

const AssetListList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Code', key: 'code' },
        { header: 'Category', key: 'category' },
        { header: 'Active', key: 'active', render: (r) => (
            <span className={`px-2 py-1 rounded text-xs ${r.active === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {r.active}
            </span>
        )}
    ];

    return (
        <GenericList 
            title="Asset List" 
            api={AssetListAPI} 
            columns={columns} 
            basePath="/asset-list" 
            breadcrumbs={['Asset List', 'List']}
        />
    );
};

export default AssetListList;
