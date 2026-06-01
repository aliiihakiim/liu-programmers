import React from 'react';

const PageHeader = ({title}) => {
    return (
        <header>
            <h1 style={{textAlign: 'center'}}>{title}</h1>
        </header>
    )
}

export default PageHeader;