import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

type SourceProps = { sourceId: string };

function SourceMessage({ sourceId }: SourceProps) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        const onMessage = (payload: number) => setMessage(payload);
        subscribe(sourceId, onMessage);
        return () => unsubscribe(sourceId, onMessage);
    }, [sourceId]);

    return <div>{sourceId}: {message}</div>;
}

export function Effects({ sourceId }: SourceProps) {
    return <SourceMessage key={sourceId} sourceId={sourceId} />;
}
