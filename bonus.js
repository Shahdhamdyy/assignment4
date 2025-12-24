//awel haaga han3ml function to find the longest common prefix among an array of strings
var longestCommonPrefix = function (strs) {
    //law array fadya yaany mafesh prefix rag3 string fady 
    if (strs.length === 0) return "";
    //khaly awel kelma prefix mabd2yn 
    let prefix = strs[0];
    //hanlf ala baay el kelmat fel array
    for (let i = 1; i < strs.length; i++) {
        //law el prefix msh bbd2 bel kelma el 7alya han2s el akher 7arf mn el prefix
        while (strs[i].indexOf(prefix) !== 0) {
            //Nshel akher 7arf mn el prefix
            prefix = prefix.slice(0, -1);
            //law prefix b2a fady rag3 string fady
            if (prefix === "") return "";
        }
    }

    return prefix;
};
console.log(longestCommonPrefix(["flower", "flow", "flight"]));
