import { Pagination, PaginationItem } from '@mui/material'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function LetterNav({setLetter}) {
    return (
        <Pagination count={alphabet.length} boundaryCount={alphabet.length}
            hidePrevButton="true" hideNextButton="true"
            variant="outlined" shape="rounded" sx={{mb: 3}}
            onChange={e => setLetter(e.target.textContent)}
            renderItem={(item) => (
                <PaginationItem {...item} page={alphabet[item.page - 1]} />
            )}
        />
    )
}

export default LetterNav