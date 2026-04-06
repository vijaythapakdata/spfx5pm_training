import { ChoiceGroup, ComboBox, Dropdown, PrimaryButton, Slider, TextField, Toggle } from '@fluentui/react';
import * as React from 'react';
const ReactForm:React.FC<{}>=()=>{
    return(
    <>
    <form>
        <TextField
        label='Name'
        placeholder='Enter your name here....'
        required
        iconProps={{iconName:'people'}}
        
        />
        <TextField
        label='Email'
        placeholder='Enter your email here....'
      
        iconProps={{iconName:'mail'}}
        
        />

        <TextField
        label='Compensation'
      prefix='$'
      suffix='USD'
        
        />
          <TextField
        label='Password'
     type='password'
     canRevealPassword
        
        />

          <TextField
        label='File'
     type='file'
   
        
        />

        {/* Dropdwon */}

        <Dropdown
        label='Department'
        options={[
            {key:"IT",text:"IT"},
            {key:"HR",text:"HR"},
            {key:"Finance",text:"Finance"}
        ]}
        multiSelect
        placeholder='--select--'

        />

        {/* searchable dropdown */}

        <ComboBox
        label="Skills"
        options={[
            {key:"App Development",text:"App Development"},
            {key:"Public Speaking",text:"Public Speaking"}
        ]}
        allowFreeform
        autoComplete='on'
        />

{/* Slider */}
<Slider
label='Experinece'
min={0}
max={25}
step={0.1}


/>

{/* Toggle */}
<Toggle
label="Check"
/>

{/* Radio button */}
<ChoiceGroup
label='Gender'
options={[
    {key:"Male",text:"Male"},
    {key:"Female",text:"Female"}
]}
/>
<br/>
<PrimaryButton
text="Save"
iconProps={{iconName:"save"}}
onClick={()=>alert("I am save button")}
/>
&nbsp;&nbsp;&nbsp;
<PrimaryButton
text="Cancel"
iconProps={{iconName:"cancel"}}
onClick={()=>alert("I am cancel button")}
/>
    </form>
    </>
    
)
}
export default ReactForm