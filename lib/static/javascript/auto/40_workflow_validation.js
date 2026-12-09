/*
 Workflow validation is reported to the user via a warning message. The warning message is generated on a (potentially) different page
 to the page where the user will see the message. Making it hard for the server to determine if the invalid field is on the current
 page or not.
 So, it always returns full absolute links to invalid fields, and this js will rewrite them to local links if necessary
 Local links will avoid reloading the current page to navigate to a specific field, therefore maintaining the warning.

 Long term we should use something else to report validation issues other than the message system.
*/

function url_up_to_hash(url)
{
    let hash_index = url.indexOf("#");
    if (hash_index >= 0)
    {
        return url.slice(0, hash_index);
    }
    
    return url;
}

document.addEventListener("DOMContentLoaded", ()=>{
    
    let validation_warning_links = document.querySelectorAll("a.validation_warning");
    let params = new URLSearchParams(window.location.search);
    const must_be_sames = ["screen", "stage"];
    
    for (const validation_warning_link of validation_warning_links)
    {
        let link_url = validation_warning_link.getAttribute("href");
        let link_url_without_hash = link_url.slice(0, link_url.indexOf('#'));
        console.log(`link_url_without_hash = ${link_url_without_hash}`)
        let link_params = new URLSearchParams(link_url_without_hash);
        let same_page = true;
        for (const must_be_same of must_be_sames)
        {
            if (link_params.has(must_be_same) != params.has(must_be_same))
            {
                same_page = false;
                break;
            }
            if( link_params.has(must_be_same) && link_params.get(must_be_same) != params.get(must_be_same))
            {
                same_page = false;
                break;
            }
        }
        if(same_page)
        {
            // same_page page, make relative
            validation_warning_link.href = link_url.slice(link_url.indexOf("#"));
        }

    }
});