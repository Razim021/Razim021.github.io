/** The address, which may only break before the "@". */
export function Email({ address }: { address: string }) {
  const at = address.indexOf("@");
  return (
    <>
      <span className="whitespace-nowrap">{address.slice(0, at)}</span>
      <wbr />
      <span className="whitespace-nowrap">{address.slice(at)}</span>
    </>
  );
}
