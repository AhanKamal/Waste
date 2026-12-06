function PhotoCredit({ author, license, source }) {
  return (
    <a
      className="photo-credit"
      href={source}
      rel="noreferrer"
      target="_blank"
    >
      Photo: {author} · {license}
    </a>
  )
}

export default PhotoCredit
