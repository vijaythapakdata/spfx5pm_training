import * as React from 'react';
import { ChoiceGroup, ComboBox, DefaultButton, Dropdown, PrimaryButton, SearchBox, Slider, TextField } from '@fluentui/react';
const BasicForm:React.FC<{}>=()=>{
    return(
        <>
        {/* Form  */}
        <SearchBox
        placeholder='search here...' iconProps={{iconName:'search'}}
        />
        <br/>
        <hr/>
        <h4> Employee Basic Form</h4>
        <TextField
        label ="Name"
        type="text"
        placeholder='enter your name here'
        required={true}
        iconProps={{iconName:"people"}}
        />

        <TextField
        label ="Email"
        type="text"
        placeholder='enter your email here'
     
        iconProps={{iconName:"mail"}}
        />
        <TextField
        label ="Compensation"
        type="text"
       prefix='$'
       suffix='USD'
        />
        <TextField
        label ="Password"
        type="password"
    canRevealPassword={true}
        />
         <TextField
        label ="File"
        type="file"
   
        />

        {/* Dropdown */}

        <Dropdown
        label='Department'
        options={[
            {key:"IT",text:"IT"},
            {key:"HR",text:"HR"},
            {key:"Finance",text:"Finance"},
            {key:"HRBP",text:"HRBP"}
        ]}
        multiSelect
        />
        {/* Radio button */}
        <ChoiceGroup
        label='Gender'
        options={[
            {key:"Male",text:"Male"},
            {key:"Female",text:"Female"}
        ]}
        />
        <ComboBox
        label='Department'
        options={[
            {key:"IT",text:"IT"},
            {key:"HR",text:"HR"},
            {key:"Finance",text:"Finance"},
            {key:"HRBP",text:"HRBP"}
        ]}
        multiSelect
        autoComplete='on'
        allowFreeform
        />
        {/* Slider */}
        <Slider
        label='Experince'
        min={0}
        max={20}
        step={0.1}
        
        />
        <TextField
        label='Address'
        placeholder='write your address here ....'
        rows={5}
        multiline
        iconProps={{iconName:"location"}
    }
        />
        {/* buttons */}
        <br/>
        <PrimaryButton text='Save' type='submit' 
        iconProps={{iconName:"save"}} 
        onClick={()=>alert("Saved successfully")}/>&nbsp;&nbsp;&nbsp;&nbsp;
       
       
        <DefaultButton text='Reset'  
        iconProps={{iconName:"reset"}} 
        onClick={()=>alert("reset successfully")}/>
        </>
    )
}

export default BasicForm