export function Chess() {
    const board = [];
    return (
        <div>
            <h1>Chess Board</h1>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 50px)', width: '400px'}}> 
                {Array(8).fill(null).map((_, rowIndex) => 
                    Array(8).fill(null).map((_, colIndex) => {
                        const isBlack = (rowIndex + colIndex) % 2 === 1;
                        return (
                            <div 
                                key={`${rowIndex}-${colIndex}`}
                                style={{width: '50px', height: '50px', backgroundColor: isBlack ? 'black' : 'white'}}
                            ></div>
                        );
                    })
                )}
            </div>
        </div>
    );
}