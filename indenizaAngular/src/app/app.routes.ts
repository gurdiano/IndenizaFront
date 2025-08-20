import { Routes } from '@angular/router';
import { FormClientDataComponent } from './components/forms/form-client-data/form-client-data.component';
import { FormClientAddressComponent } from './components/forms/form-client-address/form-client-address.component';
import { FormHospitalComponent } from './components/forms/form-hospital/form-hospital.component';
import { FormVehicleComponent } from './components/forms/form-vehicle/form-vehicle.component';
import { FormServiceFeeComponent } from './components/forms/form-service-fee/form-service-fee.component';

export const routes: Routes = [
    {path: '', redirectTo: '/client', pathMatch: 'full'},
    {path: 'client', component: FormClientDataComponent},
    {path: 'client-address', component: FormClientAddressComponent},
    {path: 'hospital', component: FormHospitalComponent},
    {path: 'vehicle', component: FormVehicleComponent},
    {path: 'service-fee', component: FormServiceFeeComponent},
];

