export default ({ path }) => {

    if (!path) throw new Error('Path is required');

    // If the path is in the format '@scope/package/subpath'
    const scopedPattern = /^@([^\/]+\/[^\/]+)(?:\/(.+))?$/;
    // If the path is in the format 'package/subpath'
    const simplePattern = /^([^\/]+)(?:\/(.+))?$/;

    let match;

    if ((match = path.match(scopedPattern))) {
        return {
            path,
            package: '@' + match[1], // '@' karakterini ekledik
            subpath: match[2] || null
        };
    } else if ((match = path.match(simplePattern))) {
        return {
            path,
            package: match[1],
            subpath: match[2] || null
        };
    }

    return null; // Return null if the format isn't recognized
}