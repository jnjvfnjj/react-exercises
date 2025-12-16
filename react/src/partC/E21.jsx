import React from 'react';

export default function HtmlBlock({ html }) {
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
}